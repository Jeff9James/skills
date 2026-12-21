# Audit recipes: an Android / Compose app, and a launcher in particular

Use with SKILL.md. Every recipe produces a number you can put in a finding. Run the commands from
the app module's source root (for a Kotlin/Compose app,
`app/src/main/java/<package>/`).

## 1. Count the decisions on a screen (chapter 28)

    rg -c 'ListItem\(|Slider\(|Switch\(|FilterChip\(|TextButton\(|Button\(|IconButton\(' ui/<screen>.kt

Then read the row labels in the order they render:

    rg -o 'R\.string\.[a-z_]+' --no-filename ui/<screen>.kt | sed 's/R.string.//'

A page with more than about a dozen decisions needs a disclosure or a split. Report the count and
the number of sliders separately: a slider is a decision with a range, so it costs more than a row.

## 2. Find controls that render on every page (chapters 15 and 20)

Compose settings screens built from one `LazyColumn` with `if (page == X)` guards fail quietly: an
`item {}` that slips outside its guard renders on every page. Check the nesting, not the intent:

    rg -n 'page ==|item \{|ValueRow\(|HorizontalDivider' ui/settings/SettingsScreen.kt

For each `item {` line, find the nearest enclosing `if (page ==`. If there is none before the
matching brace, that row is on every page. Report the count of stray rows and the page where a user
would see them.

## 3. Count the names for one concept (chapter 16)

    rg -o '<string name="[a-z_]+">[^<]+' res/values/strings.xml | sed 's/<string name="//;s/">/ = /'

Then group by concept, not by key: the same feature often carries a page title, a row label, a
section header and a note, each with a different name. Report the groups with more than one name,
and the keys that disagree. Two names for one concept is a finding even when both are good words.

Also check the duplicate-header pattern: a page whose top bar title equals its first section
header says the same thing twice.

    rg -n 'SectionHeader\(' ui/settings/SettingsScreen.kt

## 4. Measure the spacing scale (chapter 20)

    rg -o '\b[0-9]+(?:\.[0-9]+)?\.dp' -N ui/ | sed 's/.*://' | sort -n | uniq -c | sort -rn

More than about 12 distinct gap values means there is no scale. Then check the roles: if one value
(for example 8dp) is used both between a label and its control and between two groups, proximity is
not distinguishing inside from between. Report both numbers: distinct values, and the value that
does two jobs.

## 5. Check touch targets and clampable controls (chapter 13)

    rg -n 'heightIn|size\(|height\(|width\(|minimumInteractiveComponentSize' ui/

Every clickable needs at least 48dp in both axes. Then check user-settable sizes: any dimension a
person can set, or a document can set, needs a floor. Grep the store for the clamp:

    rg -n 'coerceIn|MIN_|MAX_' data/<Store>.kt

A field read with `optInt(...) ?: fallback` and no `coerceIn` can be pasted to 4dp. An opacity
floor of 0.15 is a control that is invisible over a bright wallpaper. Both are findings.

## 6. Find hidden gestures (chapter 17)

    rg -n 'detectTapGestures|detectDragGestures|pointerInput|combinedClickable|onLongClick' ui/

For each one, find its visible signifier: a label, a hint, a handle, a mark on screen. A gesture
whose only signifier is a one-time toast, or a note in a different settings page, is a recall
requirement. Report the gesture, the file, and where (if anywhere) the screen says it exists.

## 7. Audit empty and error states (chapter 30)

    rg -o '<string name="[a-z_]*(empty|missing|failed|error|no_)[a-z_]*">[^<]+' res/values/strings.xml

For each one, open the composable that shows it and look for an action: a button, a retry, a link to
the setting that fixes it. Report the count of states with no action, and name the action each one
needs. "Try again later" and "contact support" without a control are not actions.

## 8. Count the interruptions (chapter 29)

    rg -n 'PermissionBanner\(|AlertDialog\(|ModalBottomSheet\(|Snackbar\(' ui/

Report how many can be on screen at once. Two banners stacked above the first control, each with
its own Allow button, is two interruptions for one feature. Red error styling for a permission that
is simply not granted yet is a chapter 24 finding as well.

## 9. Check the first moment of value (chapter 22)

List, in order, everything the app asks before the person can use the main feature: set as default,
grant permissions, choose a theme, sign in. Report the position of the first real payoff in that
list. Asks before it are the finding.

## 10. Write the two lists

    Findings   ID, where (file:line), chapter + URL, measured, change
    Satisfied  principle, the measurement that shows it holds

The satisfied list is not padding. It is the record that stops the next refactor from reopening a
decision that was already checked (chapter 37).

## Launcher-specific surfaces worth auditing every time

- The home screen's first read: can a stranger say what this is in five seconds (chapter 11).
- The edge handle and any gesture surface: signifier, target size, and whether the gesture can be
  configured into uselessness (chapter 13).
- Settings: the hub's row names, the count of rows, and whether descriptions name outcomes or
  mechanisms (chapters 21 and 28).
- Anything JSON-configurable: a pasted document can set a control to a value no designer would
  allow. Clamp it in the parser, not only in the UI (chapter 13).
- Empty states on a fresh install, when there are no apps, no widgets and no rules yet
  (chapter 30).
