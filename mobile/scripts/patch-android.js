'use strict';

// Passt das von "npx cap add android" erzeugte Android-Projekt an:
// Plugin + MainActivity, Icons, Mindest-Android-Version, Versionsnummer, Signierung.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const android = path.join(root, 'android');
const pkg = JSON.parse(fs.readFileSync(path.join(root, '..', 'package.json'), 'utf8'));

function mustExist(file) {
  if (!fs.existsSync(file)) throw new Error('Not found (Capacitor template changed?): ' + file);
  return file;
}
function edit(file, fn) {
  const before = fs.readFileSync(mustExist(file), 'utf8');
  const after = fn(before);
  fs.writeFileSync(file, after);
  return before !== after;
}

// 1) Java-Dateien
const javaDir = path.join(android, 'app', 'src', 'main', 'java', 'app', 'gotrack', 'android');
fs.mkdirSync(javaDir, { recursive: true });
fs.copyFileSync(path.join(root, 'GoTrackPlugin.java'), path.join(javaDir, 'GoTrackPlugin.java'));
fs.copyFileSync(path.join(root, 'MainActivity.java'), path.join(javaDir, 'MainActivity.java'));
// Widget (Startbildschirm): Java-Klassen
const widgetDir = path.join(root, 'widget');
for (const name of fs.readdirSync(widgetDir)) {
  if (name.endsWith('.java')) fs.copyFileSync(path.join(widgetDir, name), path.join(javaDir, name));
}

// 2) Icons (alte Dichte-Ordner mit Adaptive-Icons entfernen, damit unser Bild ueberall gilt)
const res = path.join(android, 'app', 'src', 'main', 'res');
for (const dir of fs.readdirSync(res)) {
  if (dir.startsWith('mipmap-anydpi')) fs.rmSync(path.join(res, dir), { recursive: true, force: true });
}
const iconsDir = path.join(root, 'icons');
for (const dir of fs.readdirSync(iconsDir)) {
  const target = path.join(res, dir);
  fs.mkdirSync(target, { recursive: true });
  for (const file of fs.readdirSync(path.join(iconsDir, dir))) {
    fs.copyFileSync(path.join(iconsDir, dir, file), path.join(target, file));
  }
}

// 2b) Widget: Layouts, Farben usw. kopieren und Texte in allen App-Sprachen aus i18n erzeugen
function copyDir(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    if (entry.isDirectory()) copyDir(path.join(from, entry.name), path.join(to, entry.name));
    else fs.copyFileSync(path.join(from, entry.name), path.join(to, entry.name));
  }
}
copyDir(path.join(widgetDir, 'res'), res);
const I18N = require(path.join(root, '..', 'renderer', 'i18n.js'));
const xmlEscape = (text) =>
  String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/'/g, "\\'")
    .replace(/"/g, '\\"')
    .replace(/^([@?])/, '\\$1');
function widgetStrings(lang) {
  const d = I18N.dictionaries[lang];
  const en = I18N.dictionaries.en;
  const pick = (key) => (d && d[key] !== undefined ? d[key] : en[key]);
  return (
    '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n' +
    (lang === 'en' ? '    <string name="gt_widget_name" translatable="false">GoTrack!</string>\n' : '') +
    '    <string name="gt_widget_choose">' + xmlEscape(pick('widget.choose')) + '</string>\n' +
    '    <string name="gt_widget_empty">' + xmlEscape(pick('widget.empty')) + '</string>\n' +
    '    <string name="gt_widget_ok">' + xmlEscape(pick('common.done')) + '</string>\n' +
    '</resources>\n'
  );
}
for (const lang of Object.keys(I18N.dictionaries)) {
  const dir = path.join(res, lang === 'en' ? 'values' : 'values-' + lang);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'gt_widget_strings.xml'), widgetStrings(lang));
}

// 2c) Widget in der Manifest-Datei anmelden
edit(path.join(android, 'app', 'src', 'main', 'AndroidManifest.xml'), (t) => {
  if (t.includes('GoTrackWidgetProvider')) return t;
  if (!t.includes('</application>')) throw new Error('</application> not found in AndroidManifest.xml');
  const block = `
        <receiver android:name="app.gotrack.android.GoTrackWidgetProvider" android:exported="true" android:label="GoTrack">
            <intent-filter>
                <action android:name="android.appwidget.action.APPWIDGET_UPDATE" />
            </intent-filter>
            <meta-data android:name="android.appwidget.provider" android:resource="@xml/gotrack_widget_info" />
        </receiver>
        <service android:name="app.gotrack.android.GoTrackWidgetService" android:permission="android.permission.BIND_REMOTEVIEWS" android:exported="false" />
        <activity android:name="app.gotrack.android.GoTrackWidgetConfigActivity" android:exported="true" android:theme="@android:style/Theme.DeviceDefault.DayNight">
            <intent-filter>
                <action android:name="android.appwidget.action.APPWIDGET_CONFIGURE" />
            </intent-filter>
        </activity>
    `;
  return t.replace('</application>', block + '</application>');
});

// 3) Mindest-Android 10 (noetig fuer den Export nach Downloads ohne Berechtigung)
edit(path.join(android, 'variables.gradle'), (t) => {
  if (!/minSdkVersion\s*=\s*\d+/.test(t)) throw new Error('minSdkVersion not found in variables.gradle');
  return t.replace(/minSdkVersion\s*=\s*\d+/, 'minSdkVersion = 29');
});

// 4) Versionsnummer aus ../package.json (0.3.2 -> Code 302)
const [major, minor, patch] = pkg.version.split('.').map((n) => parseInt(n, 10) || 0);
const versionCode = major * 10000 + minor * 100 + patch;
const gradleFile = path.join(android, 'app', 'build.gradle');
edit(gradleFile, (t) => {
  if (!/versionCode\s+\d+/.test(t) || !/versionName\s+"[^"]*"/.test(t)) throw new Error('versionCode/versionName not found in app/build.gradle');
  return t.replace(/versionCode\s+\d+/, 'versionCode ' + versionCode).replace(/versionName\s+"[^"]*"/, 'versionName "' + pkg.version + '"');
});

// 5) Signierung: Schluessel aus Umgebungsvariablen (siehe .github/workflows/build-android.yml)
const signing = `

// --- GoTrack: Signierung der Release-APK ---
android {
    signingConfigs {
        gotrackRelease {
            storeFile file(System.getenv("GOTRACK_KEYSTORE") ?: "gotrack.keystore")
            storePassword System.getenv("GOTRACK_KEYSTORE_PASSWORD")
            keyAlias System.getenv("GOTRACK_KEY_ALIAS")
            keyPassword System.getenv("GOTRACK_KEY_PASSWORD")
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.gotrackRelease
        }
    }
}
`;
edit(gradleFile, (t) => (t.includes('gotrackRelease') ? t : t + signing));

// 6) App-Name
edit(path.join(res, 'values', 'strings.xml'), (t) => t.replace(/<string name="app_name">[^<]*<\/string>/, '<string name="app_name">GoTrack</string>').replace(/<string name="title_activity_main">[^<]*<\/string>/, '<string name="title_activity_main">GoTrack</string>'));

console.log('Android project patched: version ' + pkg.version + ' (code ' + versionCode + ')');
