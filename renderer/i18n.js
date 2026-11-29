/*
 * GoTrack! – Übersetzungen.
 * Neue Sprache hinzufügen: Texte in i18n-more.js ergänzen (gleiche Schlüssel wie "en", Mehrzahlformen nach Sprache)
 * und die Sprache mit Eigennamen in LANGUAGE_NAMES (logic.js) eintragen. Der Einstellungsdialog nutzt diese Liste automatisch.
 * Fehlt ein Text in einer Sprache, wird automatisch der englische verwendet.
 *
 * Platzhalter wie {title} werden ersetzt. Schlüssel mit ".one"/".other" (je nach Sprache auch .zero/.two/.few/.many) sind Mehrzahlformen: t('count.goals', { n: 3 }).
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('./i18n-more.js'));
  } else {
    root.GoI18n = factory(root.GoI18nMore || {});
  }
})(typeof self !== 'undefined' ? self : this, function (more) {
  'use strict';

  const en = {
    'common.cancel': 'Cancel',
    'common.save': 'Save',
    'common.ok': 'OK',
    'common.delete': 'Delete',
    'common.edit': 'Edit',
    'common.add': 'Add',
    'common.create': 'Create',
    'common.done': 'Done',

    'nav.overview': 'Overview',
    'nav.history': 'History',
    'nav.menu': 'Menu',
    'nav.inProgress': 'Goals in progress',
    'nav.achieved': 'Achieved goals',
    'nav.categories': 'Categories',
    'nav.newCategory': 'New category',
    'nav.export': 'Export',
    'nav.import': 'Import',
    'nav.settings': 'Settings',

    'brand.rename': 'Rename your list',
    'brand.dialogTitle': 'Name of your list',
    'brand.dialogLabel': 'Shown at the top left, e.g. Goals, Dreams. Leave empty for the default name.',

    'count.goals.one': '{n} goal',
    'count.goals.other': '{n} goals',
    'count.goalsOf.one': '{n} goal',
    'count.goalsOf.other': '{n} goals',
    'count.stepsOf.one': '{n} step',
    'count.stepsOf.other': '{n} steps',
    'count.categories.one': '{n} category',
    'count.categories.other': '{n} categories',

    'progress.total': 'Overall progress',
    'progress.reached': '{done} of {goals} reached',
    'progress.none': 'No goals yet',

    'overview.emptyTitle': 'Your list is still empty',
    'overview.emptyText': 'Create a category, for example “Bucket list”, and add your goals there.',
    'overview.createFirst': 'Create first category',
    'overview.loadExample': 'Load example',

    'category.up': 'Move category up',
    'category.down': 'Move category down',
    'category.noGoals': 'There are no goals in this category yet. Add your first goal above.',

    'goal.addPlaceholder': 'Add a new goal, e.g. “Travel to Japan”',
    'goal.newAria': 'New goal',
    'goal.markReached': 'Mark “{title}” as reached',
    'goal.noSteps': 'No steps yet',
    'goal.reached': 'Reached',
    'goal.stepsDone': '{done} of {steps} done',
    'goal.created': 'Created on {date}',
    'goal.reachedOn': 'Reached on {date}',
    'goal.up': 'Move goal up',
    'goal.down': 'Move goal down',
    'goal.deleteTitle': 'Delete goal?',
    'goal.deleteText': '“{title}” will be deleted including all its steps, notes and history entries.',
    'goal.editTitle': 'Edit goal',
    'goal.editLabel': 'Title of the goal',
    'goal.dateLabel': 'Reached on',
    'goal.descPlaceholder': 'Describe this goal (optional)',
    'goal.descAria': 'Description of the goal',

    'step.addPlaceholder': 'Add a new step, e.g. “Book flight”',
    'step.newAria': 'New step',
    'step.hint': 'Break your goal into small steps. Progress is calculated automatically.',
    'step.up': 'Move step up',
    'step.down': 'Move step down',
    'step.edit': 'Edit step',
    'step.delete': 'Delete step',
    'step.details': 'Details and notes',
    'step.editTitle': 'Edit step',
    'step.editLabel': 'Step',
    'step.doneOn': 'Completed on',
    'step.descPlaceholder': 'Describe this step in more detail (optional)',
    'step.descAria': 'Description of the step',

    'notes.title': 'Notes & memories',
    'notes.placeholder': 'Write down what you experienced, how it felt, what you want to remember…',
    'notes.add': 'Add note',
    'notes.empty': 'No notes yet.',
    'notes.editTitle': 'Edit note',
    'notes.textLabel': 'Note',
    'notes.dateLabel': 'Date',
    'notes.edit': 'Edit note',
    'notes.delete': 'Delete note',
    'notes.deleteTitle': 'Delete note?',
    'notes.deleteText': 'This note will be deleted.',

    'history.title': 'History',
    'history.subtitle': 'Everything you have achieved and remembered, newest first.',
    'history.all': 'All',
    'history.goals': 'Goals',
    'history.steps': 'Steps',
    'history.notes': 'Notes',
    'history.empty': 'Nothing here yet. Complete steps or goals and write notes: they will show up here.',
    'history.open': 'Open goal',
    'history.goalCreated': 'Goal {goal} created',
    'history.goalReached': 'Goal {goal} reached',
    'history.stepDone': 'Step {step} of {goal} completed',
    'history.noteGoal': 'Note on {goal}',
    'timer.set': 'Set time',
    'timer.remove': 'Remove time',
    'timer.at': 'Date and time',
    'timer.reset': 'Reset all steps at that time',
    'timer.repeat': 'Repeat',
    'timer.repeat.none': 'Do not repeat',
    'timer.repeat.daily': 'Every day',
    'timer.repeat.weekly': 'Every week',
    'timer.repeat.monthly': 'Every month',
    'timer.repeat.custom': 'Every few days',
    'timer.every': 'Number of days',
    'timer.resetsOn': 'Resets: {when}',
    'timer.dueOn': 'Due: {when}',
    'timer.overdue': 'Overdue: {when}',
    'timer.hint': 'Optional. Without reset it is just a deadline. With reset, all steps start over at that time, for example for a weekly checklist.',
    'history.goalReset': '{goal} was reset – {done} of {total} done',
    'widget.choose': 'Choose goals for this widget',
    'widget.empty': 'No goals selected for this widget',
    'history.noteStep': 'Note on {step} ({goal})',
    'inprogress.title': 'Goals in progress',
    'inprogress.subtitle': 'Everything you are still working on, grouped by category.',
    'inprogress.empty': 'No open goals. Add a goal in one of your categories.',
    'achieved.title': 'Achieved goals',
    'achieved.subtitle': 'All goals you have reached, newest first.',
    'achieved.empty': 'No goal reached yet. Your first success will show up here.',
    'achieved.on': 'Reached on {date}',
    'goal.createdLabel': 'Created on',

    'cat.newTitle': 'New category',
    'cat.editTitle': 'Edit category',
    'cat.name': 'Name',
    'cat.namePlaceholder': 'e.g. Bucket list',
    'cat.symbol': 'Symbol',
    'cat.color': 'Color',
    'cat.noSymbol': 'No symbol (dot)',
    'cat.symbolHint': 'Pick a symbol or paste your own emoji (Windows: Win + .)',
    'cat.symbolAria': 'Symbol {e}',
    'cat.deleteTitle': 'Delete category?',
    'cat.deleteText': '“{name}” will be deleted with {goals} and all their steps. This cannot be undone.',
    'cat.deleteTextEmpty': '“{name}” will be deleted.',

    'settings.title': 'Settings',
    'settings.language': 'Language',
    'settings.langAuto': 'Automatic (system language)',
    'settings.listName': 'Name of your list',
    'settings.theme': 'Color scheme',
    'theme.system': 'Like the system (automatic)',
    'theme.light': 'Light',
    'theme.dark': 'Dark',
    'settings.accent': 'Accent color',
    'settings.accentCustom': 'Custom accent color',
    'settings.accentAria': 'Accent color {c}',
    'settings.font': 'Font size ({n} %)',
    'settings.radius': 'Corner radius ({n} px)',
    'settings.density': 'Spacing',
    'density.compact': 'Compact',
    'density.normal': 'Normal',
    'density.roomy': 'Spacious',
    'settings.reset': 'Restore defaults',
    'settings.dataFile': 'Your data is stored only on this device: {path}',
    'settings.dataBrowser': 'Your data is stored only in this browser.',
    'settings.showFolder': 'Show data folder',

    'export.done': 'Exported: {path}',
    'export.saved': 'File saved',
    'export.failTitle': 'Export failed',
    'export.dialogTitle': 'Export goals',
    'export.filter': 'GoTrack file (JSON)',

    'import.failTitle': 'Import failed',
    'import.title': 'Import file',
    'import.summary': 'The file contains {cats} with {goals}. What should happen?',
    'import.mergeInfo': 'Merge: adds what is new and keeps completed steps. Nothing is deleted and your settings stay.',
    'import.replaceInfo': 'Replace: your current data is completely replaced by the file. Tip: export it first.',
    'import.merge': 'Merge',
    'import.replace': 'Replace',
    'import.merged': 'Merged. New categories: {c}, new goals: {g}, updated goals: {u}',
    'import.replaced': 'Import complete: your data was replaced.',
    'import.dialogTitle': 'Import goals',
    'import.filter': 'GoTrack file (JSON)',
    'import.allFiles': 'All files',

    'err.invalid_data': 'The file does not contain valid data.',
    'err.newer_version': 'This data comes from a newer version of the app. Please update the app and try again.',
    'err.no_categories': 'No categories were found in the file.',
    'err.unreadable': 'The file could not be read. It is not a valid GoTrack file.',
    'err.foreign_file': 'This file is not from this app.',
    'err.too_big': 'The file is too large.',
    'err.save_failed': 'The file could not be saved: {detail}',
    'err.read_failed': 'The file could not be read: {detail}',
    'err.save': 'Saving failed: {msg}',
    'err.loadTitle': 'Your data could not be loaded',
    'err.untouched': 'Nothing was changed or overwritten. Your file is untouched.',

    'notice.backup': 'The main data file was damaged. The latest backup was loaded.',
    'notice.corrupt': 'The saved data was damaged and could not be read.',
    'notice.corruptKept': 'The saved data was damaged and could not be read. A copy is stored in: {path}'
  };

  const de = {
    'common.cancel': 'Abbrechen',
    'common.save': 'Speichern',
    'common.ok': 'OK',
    'common.delete': 'Löschen',
    'common.edit': 'Bearbeiten',
    'common.add': 'Hinzufügen',
    'common.create': 'Anlegen',
    'common.done': 'Fertig',

    'nav.overview': 'Übersicht',
    'nav.history': 'Verlauf',
    'nav.menu': 'Menü',
    'nav.inProgress': 'Ziele in Arbeit',
    'nav.achieved': 'Erreichte Ziele',
    'nav.categories': 'Kategorien',
    'nav.newCategory': 'Neue Kategorie',
    'nav.export': 'Exportieren',
    'nav.import': 'Importieren',
    'nav.settings': 'Einstellungen',

    'brand.rename': 'Liste umbenennen',
    'brand.dialogTitle': 'Name deiner Liste',
    'brand.dialogLabel': 'Wird oben links angezeigt, z. B. Ziele, Träume. Leer lassen für den Standardnamen.',

    'count.goals.one': '{n} Ziel',
    'count.goals.other': '{n} Ziele',
    'count.goalsOf.one': '{n} Ziel',
    'count.goalsOf.other': '{n} Zielen',
    'count.stepsOf.one': '{n} Schritt',
    'count.stepsOf.other': '{n} Schritten',
    'count.categories.one': '{n} Kategorie',
    'count.categories.other': '{n} Kategorien',

    'progress.total': 'Gesamtfortschritt',
    'progress.reached': '{done} von {goals} erreicht',
    'progress.none': 'Noch keine Ziele',

    'overview.emptyTitle': 'Deine Liste ist noch leer',
    'overview.emptyText': 'Lege eine Kategorie an, zum Beispiel „Bucketliste“, und trage dort deine Ziele ein.',
    'overview.createFirst': 'Erste Kategorie anlegen',
    'overview.loadExample': 'Beispiel laden',

    'category.up': 'Kategorie nach oben',
    'category.down': 'Kategorie nach unten',
    'category.noGoals': 'In dieser Kategorie gibt es noch keine Ziele. Trage oben dein erstes Ziel ein.',

    'goal.addPlaceholder': 'Neues Ziel hinzufügen, z. B. „Japan bereisen“',
    'goal.newAria': 'Neues Ziel',
    'goal.markReached': '„{title}“ als erreicht markieren',
    'goal.noSteps': 'Noch keine Schritte',
    'goal.reached': 'Erreicht',
    'goal.stepsDone': '{done} von {steps} erledigt',
    'goal.created': 'Erstellt am {date}',
    'goal.reachedOn': 'Erreicht am {date}',
    'goal.up': 'Ziel nach oben',
    'goal.down': 'Ziel nach unten',
    'goal.deleteTitle': 'Ziel löschen?',
    'goal.deleteText': '„{title}“ wird mit allen Schritten, Notizen und Verlaufseinträgen gelöscht.',
    'goal.editTitle': 'Ziel bearbeiten',
    'goal.editLabel': 'Titel des Ziels',
    'goal.dateLabel': 'Erreicht am',
    'goal.descPlaceholder': 'Beschreibung zu diesem Ziel (optional)',
    'goal.descAria': 'Beschreibung des Ziels',

    'step.addPlaceholder': 'Neuen Schritt hinzufügen, z. B. „Flug buchen“',
    'step.newAria': 'Neuer Schritt',
    'step.hint': 'Zerlege dein Ziel in kleine Schritte. Der Fortschritt wird automatisch berechnet.',
    'step.up': 'Schritt nach oben',
    'step.down': 'Schritt nach unten',
    'step.edit': 'Schritt bearbeiten',
    'step.delete': 'Schritt löschen',
    'step.details': 'Details und Notizen',
    'step.editTitle': 'Schritt bearbeiten',
    'step.editLabel': 'Schritt',
    'step.doneOn': 'Erledigt am',
    'step.descPlaceholder': 'Beschreibe diesen Schritt genauer (optional)',
    'step.descAria': 'Beschreibung des Schritts',

    'notes.title': 'Notizen & Erinnerungen',
    'notes.placeholder': 'Halte fest, was du erlebt hast, wie es war, woran du dich erinnern möchtest …',
    'notes.add': 'Notiz hinzufügen',
    'notes.empty': 'Noch keine Notizen.',
    'notes.editTitle': 'Notiz bearbeiten',
    'notes.textLabel': 'Notiz',
    'notes.dateLabel': 'Datum',
    'notes.edit': 'Notiz bearbeiten',
    'notes.delete': 'Notiz löschen',
    'notes.deleteTitle': 'Notiz löschen?',
    'notes.deleteText': 'Diese Notiz wird gelöscht.',

    'history.title': 'Verlauf',
    'history.subtitle': 'Alles, was du geschafft und festgehalten hast, das Neueste zuerst.',
    'history.all': 'Alles',
    'history.goals': 'Ziele',
    'history.steps': 'Schritte',
    'history.notes': 'Notizen',
    'history.empty': 'Hier ist noch nichts. Erledige Schritte oder Ziele und schreibe Notizen: Sie erscheinen dann hier.',
    'history.open': 'Ziel öffnen',
    'history.goalCreated': 'Ziel {goal} erstellt',
    'history.goalReached': 'Ziel {goal} erreicht',
    'history.stepDone': 'Schritt {step} von {goal} erledigt',
    'history.noteGoal': 'Notiz zu {goal}',
    'timer.set': 'Zeit festlegen',
    'timer.remove': 'Zeit entfernen',
    'timer.at': 'Datum und Uhrzeit',
    'timer.reset': 'Alle Schritte zu diesem Zeitpunkt zurücksetzen',
    'timer.repeat': 'Wiederholen',
    'timer.repeat.none': 'Nicht wiederholen',
    'timer.repeat.daily': 'Jeden Tag',
    'timer.repeat.weekly': 'Jede Woche',
    'timer.repeat.monthly': 'Jeden Monat',
    'timer.repeat.custom': 'Alle paar Tage',
    'timer.every': 'Anzahl Tage',
    'timer.resetsOn': 'Zurücksetzen: {when}',
    'timer.dueOn': 'Fällig: {when}',
    'timer.overdue': 'Überfällig: {when}',
    'timer.hint': 'Optional. Ohne Zurücksetzen ist es nur ein Termin. Mit Zurücksetzen beginnen alle Schritte zu diesem Zeitpunkt von vorn, zum Beispiel für eine Wochen-Checkliste.',
    'history.goalReset': '{goal} wurde zurückgesetzt – {done} von {total} erledigt',
    'widget.choose': 'Ziele für dieses Widget auswählen',
    'widget.empty': 'Keine Ziele für dieses Widget ausgewählt',
    'history.noteStep': 'Notiz zu {step} ({goal})',
    'inprogress.title': 'Ziele in Arbeit',
    'inprogress.subtitle': 'Alles, woran du noch arbeitest, nach Kategorien geordnet.',
    'inprogress.empty': 'Keine offenen Ziele. Lege in einer Kategorie ein Ziel an.',
    'achieved.title': 'Erreichte Ziele',
    'achieved.subtitle': 'Alle Ziele, die du geschafft hast, das Neueste zuerst.',
    'achieved.empty': 'Noch kein Ziel erreicht. Dein erster Erfolg erscheint hier.',
    'achieved.on': 'Erreicht am {date}',
    'goal.createdLabel': 'Erstellt am',

    'cat.newTitle': 'Neue Kategorie',
    'cat.editTitle': 'Kategorie bearbeiten',
    'cat.name': 'Name',
    'cat.namePlaceholder': 'z. B. Bucketliste',
    'cat.symbol': 'Symbol',
    'cat.color': 'Farbe',
    'cat.noSymbol': 'Kein Symbol (Punkt)',
    'cat.symbolHint': 'Wähle ein Symbol oder füge ein eigenes Emoji ein (Windows: Win + .)',
    'cat.symbolAria': 'Symbol {e}',
    'cat.deleteTitle': 'Kategorie löschen?',
    'cat.deleteText': '„{name}“ wird mit {goals} und allen Schritten gelöscht. Das lässt sich nicht rückgängig machen.',
    'cat.deleteTextEmpty': '„{name}“ wird gelöscht.',

    'settings.title': 'Einstellungen',
    'settings.language': 'Sprache',
    'settings.langAuto': 'Automatisch (Systemsprache)',
    'settings.listName': 'Name deiner Liste',
    'settings.theme': 'Farbschema',
    'theme.system': 'Wie das System (automatisch)',
    'theme.light': 'Hell',
    'theme.dark': 'Dunkel',
    'settings.accent': 'Akzentfarbe',
    'settings.accentCustom': 'Eigene Akzentfarbe',
    'settings.accentAria': 'Akzentfarbe {c}',
    'settings.font': 'Schriftgröße ({n} %)',
    'settings.radius': 'Rundung der Ecken ({n} px)',
    'settings.density': 'Abstände',
    'density.compact': 'Kompakt',
    'density.normal': 'Normal',
    'density.roomy': 'Luftig',
    'settings.reset': 'Standard wiederherstellen',
    'settings.dataFile': 'Deine Daten werden nur auf diesem Gerät gespeichert: {path}',
    'settings.dataBrowser': 'Deine Daten werden nur im Speicher dieses Browsers abgelegt.',
    'settings.showFolder': 'Datenordner zeigen',

    'export.done': 'Exportiert: {path}',
    'export.saved': 'Datei gespeichert',
    'export.failTitle': 'Export nicht möglich',
    'export.dialogTitle': 'Ziele exportieren',
    'export.filter': 'GoTrack-Datei (JSON)',

    'import.failTitle': 'Import nicht möglich',
    'import.title': 'Datei importieren',
    'import.summary': 'Die Datei enthält {cats} mit {goals}. Was soll damit passieren?',
    'import.mergeInfo': 'Zusammenführen: Fügt Neues hinzu und übernimmt erledigte Schritte. Nichts wird gelöscht, deine Einstellungen bleiben.',
    'import.replaceInfo': 'Ersetzen: Dein aktueller Stand wird komplett durch die Datei ersetzt. Tipp: Exportiere ihn vorher.',
    'import.merge': 'Zusammenführen',
    'import.replace': 'Ersetzen',
    'import.merged': 'Zusammengeführt. Neue Kategorien: {c}, neue Ziele: {g}, aktualisierte Ziele: {u}',
    'import.replaced': 'Import abgeschlossen: Dein Stand wurde ersetzt.',
    'import.dialogTitle': 'Ziele importieren',
    'import.filter': 'GoTrack-Datei (JSON)',
    'import.allFiles': 'Alle Dateien',

    'err.invalid_data': 'Die Datei enthält keine gültigen Daten.',
    'err.newer_version': 'Diese Daten stammen aus einer neueren Version der App. Bitte aktualisiere die App und versuche es erneut.',
    'err.no_categories': 'In der Datei wurden keine Kategorien gefunden.',
    'err.unreadable': 'Die Datei konnte nicht gelesen werden. Es ist keine gültige GoTrack-Datei.',
    'err.foreign_file': 'Diese Datei stammt nicht aus dieser App.',
    'err.too_big': 'Die Datei ist zu groß.',
    'err.save_failed': 'Die Datei konnte nicht gespeichert werden: {detail}',
    'err.read_failed': 'Die Datei konnte nicht gelesen werden: {detail}',
    'err.save': 'Speichern fehlgeschlagen: {msg}',
    'err.loadTitle': 'Die Daten konnten nicht geladen werden',
    'err.untouched': 'Es wurde nichts verändert oder überschrieben. Deine Datei bleibt unangetastet.',

    'notice.backup': 'Die Hauptdatei war beschädigt. Die letzte Sicherung wurde geladen.',
    'notice.corrupt': 'Die gespeicherten Daten waren beschädigt und konnten nicht gelesen werden.',
    'notice.corruptKept': 'Die gespeicherten Daten waren beschädigt und konnten nicht gelesen werden. Eine Kopie liegt in: {path}'
  };

  // en und de stehen in dieser Datei, alle weiteren Sprachen in i18n-more.js
  const dictionaries = Object.assign({}, more, { en, de });

  function fill(text, params) {
    if (!params) return text;
    return text.replace(/\{(\w+)\}/g, (match, name) => (params[name] === undefined ? match : String(params[name])));
  }

  const pluralRules = {};
  function pluralCategory(language, n) {
    try {
      if (!pluralRules[language]) pluralRules[language] = new Intl.PluralRules(language);
      return pluralRules[language].select(n);
    } catch (e) {
      return n === 1 ? 'one' : 'other';
    }
  }

  // translate('de', 'count.goals', { n: 2 }) -> "2 Ziele"
  // Mehrzahl: Schluessel "count.goals.<Kategorie>" mit one/zero/two/few/many/other (je nach Sprache), Rueckfall auf ".other".
  function translate(language, key, params) {
    const dict = dictionaries[language] || en;
    let text;
    if (params && typeof params.n === 'number') {
      const cat = pluralCategory(language, params.n);
      text = dict[key + '.' + cat];
      if (text === undefined) text = dict[key + '.other'];
      if (text === undefined) text = en[key + (cat === 'one' ? '.one' : '.other')];
    }
    if (text === undefined) text = dict[key] !== undefined ? dict[key] : en[key];
    return text === undefined ? key : fill(text, params);
  }

  return { dictionaries, translate, fill };
});
