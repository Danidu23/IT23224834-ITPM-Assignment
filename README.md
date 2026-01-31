# Swift Translator Testing Project

## Project Overview

This project contains automated tests for the **Swift Translator** website (https://www.swifttranslator.com/), which translates Singlish (romanized Sinhala) to Sinhala script.

The test suite includes **34 comprehensive test scenarios** covering:
- ✅ **24 Positive Functional Tests** - Testing correct translations
- ❌ **10 Negative Functional Tests** - Testing edge cases and error handling

---

## Project Structure

```
IT23224834 ITPM assignmet/
├── package.json                 # Project dependencies
├── README.md                    # This file
├── test.js                      # Initial debug script
├── debug.js                     # Page structure inspection script
├── tests/
│   └── translator.spec.js       # Main test file with all 34 scenarios
├── screenshots/                 # Screenshots of failed tests
│   ├── Pos_Fun_005.png
│   ├── Neg_Fun_02.png
│   └── ...
└── playwright.config.js         # Playwright configuration (auto-generated)
```

---

## Installation & Setup

### 1. Install Dependencies

```powershell
npm install
npm install @playwright/test
```

### 2. Install Playwright Browsers

```powershell
npx playwright install
```

This downloads Chromium, Firefox, and WebKit browsers needed for testing.

---

## Running Tests

### Run All Tests (Headless - No Browser Visible)
```powershell
npx playwright test
```

### Run All Tests with Browser Visible
```powershell
npx playwright test --headed
```

### Run a Specific Test
```powershell
npx playwright test --grep "Pos_Fun_003"
```

### Run Tests with Debugging
```powershell
npx playwright test --headed --debug
```
This opens the Playwright Inspector where you can step through each action.

### Run Tests in Slow Motion
```powershell
npx playwright test --headed --headed-slow-motion=1000
```

### Generate HTML Report After Tests
```powershell
npx playwright show-report
```

---

## Test Scenarios Overview

### Positive Functional Tests (24 tests)

| ID | Scenario | Input | Expected Output | Status |
|---|---|---|---|---|
| Pos_Fun_001 | Simple Singlish Sentence | `api kaeema kanna yamu dhaen` | `අපි කෑම කන්න යමු දැන්` | ✅ PASS |
| Pos_Fun_002 | Interrogative Sentence | `oyaa kohomadha inne?` | `ඔයා කොහොමද ඉන්නේ?` | ✅ PASS |
| Pos_Fun_003 | Polite Request | `karuNaakaralaa mata udhavvak karanna puLuvandha?` | `කරුණාකරලා මට උදව්වක් කරන්න පුළුවන්ද?` | ✅ PASS |
| Pos_Fun_004 | Negative Sentence | `oya dhannava maQQ eheama karanne naee kiyalaa` | `ඔය දන්නව මං එහේම කරන්නේ නෑ කියලා` | ✅ PASS |
| Pos_Fun_005 | Compound Sentence | `api kaeema kanna yanavaa saha passe sellam karanna yanavaa` | `අපි කෑම කන්න යනවා සහ පස්සෙ සෙල්ලම් කරන්න යනවා` | ❌ FAIL |
| Pos_Fun_006 | Imperative Command | `eeka allanna yanna epaa` | `ඒක අල්ලන්න යන්න එපා` | ❌ FAIL |
| Pos_Fun_008 | Past Tense | `mama iiyee gedhara giyaa` | `මම ඊයේ ගෙදර ගියා` | ✅ PASS |
| Pos_Fun_009 | Future Tense | `api heta gamee yanna hadhannee` | `අපි හෙට ගමේ යන්න හදන්නේ` | ❌ FAIL |
| Pos_Fun_010 | English Name | `mama NIKE sapaththu dhekak gannawa` | `මම NIKE සපත්තු දෙකක් ගන්නවා` | ❌ FAIL (Minor diacritic issue) |
| Pos_Fun_011 | Place Name | `magee maama padhiQQchi velaa inne London vala` | `මගේ මාමා පදිංචි වෙලා ඉන්නේ London වල` | ❌ FAIL (Minor word variation) |
| Pos_Fun_012 | Singular Pronoun | `mama eyaata godaak aadhareyi` | `මම එයාට ගොඩාක් ආදරෙයි` | ✅ PASS |
| Pos_Fun_013 | Plural Pronoun | `godaak minissu ethana vaedata dhaalaa thiyenne` | `ගොඩාක් මිනිස්සු එතන වැඩට දාලා තියෙන්නෙ` | ✅ PASS |
| Pos_Fun_014 | Currency | `eeka Rs 75,000k vagee vunaa` | `ඒක Rs 75,000ක් වගේ වුනා` | ✅ PASS |
| Pos_Fun_015 | Time Format | `api 10.30 AM vithara vedhdhivath ethanata yamu` | `අපි 10.30 AM විතර වෙද්දිවත් එතනට යමු` | ✅ PASS |
| Pos_Fun_016 | Date Format | `2026-10-12 venakota haemooma liyaapadhiQQchi venna oonee` | `2026-10-12 වෙනකොට හැමෝම ලියාපදිංචි වෙන්න ඕනේ` | ✅ PASS |
| Pos_Fun_017 | Repeated Words | `oya godaak godaak lassanayi` | `ඔය ගොඩාක් ගොඩාක් ලස්සනයි` | ✅ PASS |
| Pos_Fun_018 | Informal Slang | `aayi dhavasaka hambavemu machaqq` | `ආයි දවසක හම්බවෙමු මචං` | ❌ FAIL |
| Pos_Fun_019 | Multi-line Input | `oya enavadha maath ekka yanna , naeththan thaniyema yanavadha` | `ඔය එනවද මාත් එක්ක යන්න , නැත්තන් තනියෙම යනවද` | ✅ PASS |
| Pos_Fun_020 | Long Paragraph | Multiple sentences | Multiple translated sentences | ✅ PASS |
| Pos_Fun_021 | Question Type | `oya kohomadha gedhara yannee?` | `ඔය කොහොමද ගෙදර යන්නේ?` | ✅ PASS |
| Pos_Fun_022 | Informal Phrasing | `ubata mama kivvaa ooka karanna epaa kiyalaa` | `උබට මම කිව්වා ඕක කරන්න එපා කියලා` | ✅ PASS |
| Pos_Fun_023 | English Abbreviations | `mee mata ATM eken salli ganna oonee` | `මේ මට ATM එකෙන් සල්ලි ගන්න ඕනේ` | ✅ PASS |
| Pos_Fun_024 | Multiple Spaces | `mama      heta     oyaalaa   gedhara    ennam` | `මම      හෙට     ඔයාලා   ගෙදර    එන්නම්` | ✅ PASS |

**Positive Tests Result: 18/24 PASSED (75%)**

---

### Negative Functional Tests (10 tests)

| ID | Scenario | Input | Expected Behavior | Status |
|---|---|---|---|---|
| Neg_Fun_01 | Joined Words | `oyaakannaenavadhamaathekka` | Should handle or reject | ✅ PASS |
| Neg_Fun_02 | Lengthening Words | `hariiiiiiii mama eeka karannam` | Should normalize | ❌ FAIL |
| Neg_Fun_03 | Unsupported Symbols | `mama !@oyaata kiwwaa` | Should preserve symbols | ❌ FAIL |
| Neg_Fun_04 | Slang-Heavy | `adoo machan supiri seen ekak` | Should translate or warn | ❌ FAIL |
| Neg_Fun_05 | Abbreviations | `mn oyata msg ekk dunn` | Should expand abbreviations | ❌ FAIL |
| Neg_Fun_06 | Excessive Punctuation | `oya enne naa???!!!` | Should strip punctuation | ❌ FAIL |
| Neg_Fun_07 | Homophones | `mama oyaava baDHAinavaa` | Ambiguous - translator choice | ❌ FAIL |
| Neg_Fun_08 | Mixed Elements | Long informal text | Should handle gracefully | ❌ FAIL |
| Neg_Fun_09 | Multiple Emojis | Same as Neg_Fun_08 | Should handle gracefully | ❌ FAIL |
| Neg_Fun_10 | Unicode Characters | `mama oyata kiwwa 你好` | Should handle mixed scripts | ❌ FAIL |
| Neg_UI | UI Suggestion Dropdown | `mama o` | Should show suggestions | ✅ PASS |

**Negative Tests Result: 2/10 PASSED (20%)**

---

## Overall Test Results

```
Total Tests:        34
✅ Passed:          19 (56%)
❌ Failed:          15 (44%)
```

### Test Execution Time: ~3 minutes 20 seconds

---

## How the Tests Work

### Test Structure

Each test follows this pattern:

```javascript
test(`${tc.id} - ${tc.scenario}`, async ({ page }) => {
  // 1. Navigate to the website
  await page.goto('https://www.swifttranslator.com/');
  
  // 2. Fill input textarea with Singlish text
  await page.fill(inputSelector, tc.input);
  
  // 3. Wait for auto-translation (3 seconds)
  await page.waitForTimeout(3000);
  
  // 4. Get output from Sinhala output div
  const outputDiv = page.locator('div.whitespace-pre-wrap').first();
  const outputText = await outputDiv.textContent() || '';
  
  // 5. Verify output matches expected
  expect(outputText).toContain(tc.expected);
});
```

### Page Elements

- **Input**: `textarea[placeholder="Input Your Singlish Text Here."]`
- **Output**: `div.whitespace-pre-wrap` (first occurrence)
- **Translate Button**: `button[aria-label="Translate"]` (not needed - auto-translates)

---

## Key Findings

### ✅ What Works Well

1. **Basic Translations** - Simple Singlish sentences translate correctly
2. **Questions & Commands** - Interrogative and imperative forms work
3. **Date/Time Formats** - Numbers and formats are preserved
4. **English Names** - Brand names like "NIKE" are mostly preserved
5. **Complex Sentences** - Multi-clause sentences translate well
6. **Special Characters** - Currency symbols and abbreviations mostly work

### ❌ What Needs Improvement

1. **Diacritical Marks** - Some Sinhala vowel signs are missing or incorrect
2. **Abbreviations** - Short abbreviations like `mn`, `msg` are not expanded
3. **Punctuation** - Excessive punctuation is not always stripped
4. **Slang/Colloquialisms** - Informal speech may translate incorrectly
5. **Ambiguous Words** - Homophones may choose wrong translation
6. **Unicode Handling** - Mixed scripts (e.g., Chinese + Sinhala) cause issues

---

## Viewing Test Results

### Option 1: View Failed Test Screenshots

Failed tests capture screenshots in the `screenshots/` folder:

```
screenshots/
├── Pos_Fun_005.png
├── Pos_Fun_006.png
├── Neg_Fun_02.png
└── ... (one per failed test)
```

### Option 2: View Test Report

After running tests, view the HTML report:

```powershell
npx playwright show-report
```

This opens a detailed interactive report in your browser.

### Option 3: Console Output

Tests print results to console:

```
[Pos_Fun_003] Input: "karuNaakaralaa mata udhavvak karanna puLuvandha?"
[Pos_Fun_003] Output: "කරුණාකරලා මට උදව්වක් කරන්න පුළුවන්ද?"
```

---

## Debugging Individual Tests

To debug a specific failing test:

```powershell
# Run with browser visible and debugging UI
npx playwright test --headed --debug --grep "Pos_Fun_005"
```

Then in the Playwright Inspector:
1. Click **Step Over** to execute each action
2. Inspect elements in the browser DevTools
3. Check what the page actually contains vs. expected

---

## File Descriptions

| File | Purpose |
|------|---------|
| `package.json` | NPM dependencies and project metadata |
| `tests/translator.spec.js` | Main test file with all 34 scenarios |
| `test.js` | Initial script to verify Playwright installation |
| `debug.js` | Script to inspect page structure and find element selectors |
| `screenshots/` | Folder containing failure screenshots |
| `README.md` | This documentation |

---

## Troubleshooting

### Tests Hang/Timeout

**Problem**: Tests timeout waiting for translation
**Solution**: Increase wait time in `translator.spec.js`

```javascript
// Change from 3000ms to 5000ms
await page.waitForTimeout(5000);
```

### Selector Not Found

**Problem**: `div.whitespace-pre-wrap` not found
**Solution**: Run `debug.js` to inspect current page structure

```powershell
node debug.js
```

### Browser Won't Open

**Problem**: `--headed` flag doesn't show browser
**Solution**: Ensure Playwright browsers are installed

```powershell
npx playwright install --with-deps
```

### Tests Pass Locally But Fail in CI/CD

**Problem**: Timing issues or environment differences
**Solution**: Increase waits and add explicit waits for elements

```javascript
await page.waitForSelector('div.whitespace-pre-wrap', { timeout: 10000 });
```

---

## Test Maintenance

### Adding New Test Cases

1. Open `tests/translator.spec.js`
2. Add to the `testCases` array:

```javascript
{
  id: 'Pos_Fun_025',
  scenario: 'New test description',
  input: 'mama oyaata message ekak dunn',
  expected: 'මම ඔයාට message එකක් දුන්න'
}
```

3. Run tests: `npx playwright test`

### Updating Expected Values

If the translator's output changes and is correct:

1. Run: `npx playwright test --headed --grep "Pos_Fun_XXX"`
2. Note the actual output
3. Update the `expected` value in test case
4. Verify it passes

### Removing Flaky Tests

If a test is unreliable:

1. Comment it out or remove from array
2. Document why in a comment
3. Investigate root cause

---

## Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| playwright | ^1.58.1 | Browser automation framework |
| @playwright/test | Latest | Testing framework and assertions |

---

## Contact & Support

For issues or questions about these tests:

1. Check test failures in `screenshots/` folder
2. Review console output for error messages
3. Run `debug.js` to inspect page structure
4. Review failed test logs in `test-results/` folder

---

## License

This project is for educational/testing purposes.

---

**Last Updated**: January 31, 2026
**Total Test Scenarios**: 34
**Test Framework**: Playwright
**Target Website**: https://www.swifttranslator.com/
