using System;
using System.IO;
using System.IO.Compression;
using System.Net;
using System.Security.Cryptography;
using System.Text;
using System.Diagnostics;
using System.Collections.Generic;
using System.Web.Script.Serialization;
using System.Windows.Forms;
using System.Text.RegularExpressions;

public static class Migration {
 public const string ZipUrl="https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/releases/download/v1.21.1/YuraRBMonitor_Client_v1.21.1.zip";
 public const string ZipSha="FB6838BFC9674AE9D51FFB60C20318CB5EFE7E2613A707DFE20D3C0070CF3F0C";
 public const string LauncherSha="88E9F7E414327413D66917E27D608FE9905C4E4139E6FE03A813533EBF9D756D";
 public const string MonitorSha="7BED7083740C8E31AA9AC4114F867CE8E90D81BCF51BDD2495A2977BB5867930";
 public static string Hash(string path){using(var h=SHA256.Create())using(var f=File.OpenRead(path))return BitConverter.ToString(h.ComputeHash(f)).Replace("-","");}
 static void Assert(bool b,string m){if(!b)throw new InvalidDataException(m);}
 static void SafeAncestors(string p){for(var d=new DirectoryInfo(p);d!=null;d=d.Parent)if(d.Exists && (d.Attributes&FileAttributes.ReparsePoint)!=0)throw new InvalidDataException("Junction/symlink directory not supported: "+d.FullName);}
 static string FullTarget(string p){var t=Path.GetFullPath(p).TrimEnd(Path.DirectorySeparatorChar);Assert(Directory.Exists(t)&&Directory.GetParent(t)!=null,"Choose existing YURA client folder");SafeAncestors(t);return t;}
 static bool Within(string p,string root){return p.StartsWith(root+Path.DirectorySeparatorChar,StringComparison.OrdinalIgnoreCase);}
 static void CheckRunning(string target){foreach(string name in new[]{"YuraRB_Launcher","l2monitor"})foreach(var proc in Process.GetProcessesByName(name))using(proc){string path;try{path=proc.MainModule.FileName;}catch{throw new InvalidDataException("Close YURA Launcher and Monitor before updating.");}if(Within(Path.GetFullPath(path),target))throw new InvalidDataException("Close YURA Launcher and Monitor before updating.");}}
 static JavaScriptSerializer Json(){return new JavaScriptSerializer{MaxJsonLength=4000000,RecursionLimit=128};}
 static Dictionary<string,object> Config(string p){if((File.GetAttributes(p)&FileAttributes.ReparsePoint)!=0)throw new InvalidDataException("Linked config file not supported");return Json().Deserialize<Dictionary<string,object>>(File.ReadAllText(p,Encoding.UTF8));}
 static string ReadVersion(Dictionary<string,object> c){object v;if(!c.TryGetValue("app_version",out v))throw new InvalidDataException("Unknown client version");string x=v as string;if(x==null||!Regex.IsMatch(x,@"^v?1\.\d+(\.\d+)?$"))throw new InvalidDataException("Unknown client version");return x.TrimStart('v');}
 static void CopyDataTree(string source,string dest){if((File.GetAttributes(source)&FileAttributes.ReparsePoint)!=0)throw new InvalidDataException("Linked user data not supported; backup manually.");Directory.CreateDirectory(dest);foreach(var f in Directory.GetFiles(source)){if((File.GetAttributes(f)&FileAttributes.ReparsePoint)!=0)throw new InvalidDataException("Linked user data file not supported.");File.Copy(f,Path.Combine(dest,Path.GetFileName(f)));}foreach(var d in Directory.GetDirectories(source))CopyDataTree(d,Path.Combine(dest,Path.GetFileName(d)));}
 public static string Install(string selected,string zip,Action<string> log){
  string target=FullTarget(selected);string oldCfg=Path.Combine(target,"config.json");
  Assert(File.Exists(oldCfg)&&File.Exists(Path.Combine(target,"YuraRB_Launcher.exe"))&&File.Exists(Path.Combine(target,"l2monitor.exe")),"Select the folder containing your existing YuraRB_Launcher.exe and l2monitor.exe.");
  var old=Config(oldCfg);var v=new Version(ReadVersion(old));Assert(v.CompareTo(new Version("1.21.1"))<0,"This installer upgrades versions below v1.21.1 only.");
  CheckRunning(target);log("Verifying official ZIP / Перевірка архіву...");
  Assert(new FileInfo(zip).Length==277950603L&&Hash(zip)==ZipSha,"ZIP is damaged or does not match v1.21.1. Existing client unchanged.");
  string suffix=DateTime.Now.ToString("yyyyMMdd_HHmmss")+"_"+Guid.NewGuid().ToString("N").Substring(0,8);
  string stage=target+".STAGE_"+suffix, backup=target+".BACKUP_"+suffix;
  Assert(!Directory.Exists(stage)&&!File.Exists(stage)&&!Directory.Exists(backup)&&!File.Exists(backup),"Staging/backup already exists");
  Assert(Directory.GetParent(stage).FullName==Directory.GetParent(target).FullName&&Directory.GetParent(backup).FullName==Directory.GetParent(target).FullName,"Path guard");
  Directory.CreateDirectory(stage);SafeAncestors(stage);
  log("Extracting and verifying files / Розпакування та перевірка...");
  using(var f=File.OpenRead(zip)) using(var a=new ZipArchive(f,ZipArchiveMode.Read)){
   foreach(var entry in a.Entries){
    var key=entry.FullName.Replace('/',Path.DirectorySeparatorChar);
    var p=Path.GetFullPath(Path.Combine(stage,key));
    Assert(Within(p,stage),"Unsafe archive path");
    if(entry.Name.Length==0){Directory.CreateDirectory(p);continue;}
    Directory.CreateDirectory(Path.GetDirectoryName(p));
    using(var input=entry.Open())using(var output=new FileStream(p,FileMode.CreateNew,FileAccess.Write))input.CopyTo(output);
   }
  }
  var inventory=Json().Deserialize<Dictionary<string,object>>(File.ReadAllText(Path.Combine(stage,"release_inventory.json"),Encoding.UTF8));
  Assert((string)inventory["version"]=="v1.21.1","Inventory version mismatch");
  var entries=(System.Collections.IList)inventory["files"];Assert(entries.Count==1325,"Inventory count mismatch");
  foreach(var entry in entries){
   var item=(Dictionary<string,object>)entry;string p=Path.GetFullPath(Path.Combine(stage,(string)item["path"]));
   Assert(Within(p,stage)&&File.Exists(p),"Inventory path missing");
   Assert(new FileInfo(p).Length==Convert.ToInt64(item["size"])&&String.Equals(Hash(p),(string)item["sha256"],StringComparison.OrdinalIgnoreCase),"File verification failed: "+(string)item["path"]);
  }
  Assert(Hash(Path.Combine(stage,"YuraRB_Launcher.exe"))==LauncherSha&&Hash(Path.Combine(stage,"l2monitor.exe"))==MonitorSha,"Executable mismatch");
  var cfg=Config(Path.Combine(stage,"config.json"));
  foreach(var pair in old)if(pair.Key!="app_version"&&pair.Key!="version"&&pair.Key!="update_manifest_url"&&pair.Key!="main_script")cfg[pair.Key]=pair.Value;
  File.WriteAllText(Path.Combine(stage,"config.json"),Json().Serialize(cfg),new UTF8Encoding(false));
  foreach(string f in Directory.GetFiles(target)){
   string n=Path.GetFileName(f), ext=Path.GetExtension(n).ToLowerInvariant();
   if((n.StartsWith("license",StringComparison.OrdinalIgnoreCase)&&(ext==".json"||ext==".dat"||ext==".key"||ext==".lic"||ext==".license")||ext==".lic"||ext==".license")&&!File.Exists(Path.Combine(stage,n))){Assert((File.GetAttributes(f)&FileAttributes.ReparsePoint)==0,"Linked license not supported");File.Copy(f,Path.Combine(stage,n));}
  }
  foreach(string d in Directory.GetDirectories(target)){
   string n=Path.GetFileName(d).ToLowerInvariant();if((n=="userdata"||n=="user_data"||n=="profiles"||n=="user_profiles")&&!Directory.Exists(Path.Combine(stage,Path.GetFileName(d))))CopyDataTree(d,Path.Combine(stage,Path.GetFileName(d)));
  }
  CheckRunning(target);SafeAncestors(target);SafeAncestors(stage);log("Saving full backup / Резервна копія...");
  Directory.Move(target,backup);
  try{Directory.Move(stage,target);}catch{if(!Directory.Exists(target)&&Directory.Exists(backup))Directory.Move(backup,target);throw;}
  Assert(Hash(Path.Combine(target,"YuraRB_Launcher.exe"))==LauncherSha&&Hash(Path.Combine(target,"l2monitor.exe"))==MonitorSha,"Installed executable verification failed; backup: "+backup);
  log("SUCCESS: v1.21.1. Backup: "+backup);return backup;
 }
}
public class Program {
 [STAThread] static int Main() {
  Console.OutputEncoding=Encoding.UTF8; Console.Title="YURA RB Monitor - upgrade to v1.21.1";
  try{
   Application.EnableVisualStyles();
   string target;
   using(var choose=new FolderBrowserDialog()){
    choose.Description="Оберіть папку старого YURA RB Monitor / Выберите папку / Select existing client folder";
    choose.ShowNewFolderButton=false;string p=@"C:\Programs\YuraRBMonitor_Client";if(Directory.Exists(p)) choose.SelectedPath=p;
    if(choose.ShowDialog()!=DialogResult.OK)return 0;target=choose.SelectedPath;
   }
   string msg="Закрийте старий лаунчер та монітор. Оновити до v1.21.1, зберегти налаштування та повну резервну копію?\nЗакройте лаунчер и монитор. Обновить с резервной копией?\nClose launcher and monitor. Upgrade and retain full backup?\n\n"+target;
   if(MessageBox.Show(msg,"YURA RB Monitor",MessageBoxButtons.YesNo,MessageBoxIcon.Question)!=DialogResult.Yes)return 0;
   string work=Path.Combine(Path.GetTempPath(),"YURA-v1211-"+Guid.NewGuid().ToString("N"));Directory.CreateDirectory(work);
   string zip=Path.Combine(work,"YuraRBMonitor_Client_v1.21.1.zip");
   Console.WriteLine("Downloading official package / Завантаження офіційного архіву...");
   ServicePointManager.SecurityProtocol=SecurityProtocolType.Tls12;
   using(var client=new WebClient()){client.Headers[HttpRequestHeader.UserAgent]="YURA-RB-Monitor-Recovery/1.21.1";client.DownloadFile(Migration.ZipUrl,zip);}
   var backup=Migration.Install(target,zip,Console.WriteLine);
   try{File.Delete(zip);Directory.Delete(work,false);}catch{}
   if(MessageBox.Show("Готово! v1.21.1 встановлено. Запустити лаунчер?\nГотово. Запустить?\nInstalled. Open launcher?\n\nBackup: "+backup,"YURA RB Monitor",MessageBoxButtons.YesNo,MessageBoxIcon.Information)==DialogResult.Yes){
    Process.Start(new ProcessStartInfo(Path.Combine(target,"YuraRB_Launcher.exe")){WorkingDirectory=target});
   }
   return 0;
  }catch(Exception e){Console.WriteLine(e.Message);MessageBox.Show("Оновлення не завершено / Update not completed.\n"+e.Message,"YURA RB Monitor",MessageBoxButtons.OK,MessageBoxIcon.Error);return 1;}
 }
}
