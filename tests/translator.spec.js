import { test, expect } from '@playwright/test';

// Test data array
const testCases = [
  // ============================
  // Positive Functional Tests
  // ============================
  {
    id: 'Pos_Fun_001',
    scenario: 'Simple Singlish Sentence to Sinhala',
    input: 'api kaeema kanna yamu  dhaen',
    expected: 'අපි කෑම කන්න යමු  දැන්'
  },
  {
    id: 'Pos_Fun_002',
    scenario: 'Singlish Interrogative Sentence to Sinhala',
    input: 'oyaa kohomadha inne?',
    expected: 'ඔයා කොහොමද ඉන්නේ?'
  },
  {
    id: 'Pos_Fun_003',
    scenario: 'Polite Request Sentence',
    input: 'karuNaakaralaa mata udhavvak karanna puLuvandha?',
    expected: 'කරුණාකරලා මට උදව්වක් කරන්න පුළුවන්ද?'
  },
  {
    id: 'Pos_Fun_004',
    scenario: 'Negative Sentence',
    input: 'oya dhannava maQQ eheama karanne naee kiyalaa',
    expected: 'ඔය දන්නව මං එහේම කරන්නේ නෑ කියලා'
  },
  {
    id: 'Pos_Fun_005',
    scenario: 'Compound Sentence',
    input: 'api kaeema kanna yanavaa saha passe sellam karanna yanavaa',
    expected: 'අපි කෑම කන්න යනවා සහ පස්සෙ සෙල්ලම් කරන්න යනවා'
  },
  {
    id: 'Pos_Fun_006',
    scenario: 'Imperative Command Sentence',
    input: 'eeka allanna yanna epaa',
    expected: 'ඒක අල්ලන්න යන්න එපා'
  },
  {
    id: 'Pos_Fun_008',
    scenario: 'Past Tense Sentence',
    input: 'mama iiyee gedhara giyaa',
    expected: 'මම ඊයේ ගෙදර ගියා'
  },
  {
    id: 'Pos_Fun_009',
    scenario: 'Future Tense Sentence',
    input: 'api heta gamee yanna hadhannee',
    expected: 'අපි හෙට ගමේ යන්න හදන්නේ'
  },
  {
    id: 'Pos_Fun_010',
    scenario: 'Sentence containing an English name',
    input: 'mama NIKE sapaththu dhekak gannawa',
    expected: 'මම NIKE සපත්තු දෙකක් ගන්නවා'
  },
  {
    id: 'Pos_Fun_011',
    scenario: 'Sentence containing a place name',
    input: 'magee maama padhiQQchi velaa inne London vala',
    expected: 'මගේ මාමා පදිංචි වෙලා ඉන්නේ London වල'
  },
  {
    id: 'Pos_Fun_012',
    scenario: 'Singular Pronoun Sentence',
    input: 'mama eyaata godaak aadhareyi',
    expected: 'මම එයාට ගොඩාක් ආදරෙයි'
  },
  {
    id: 'Pos_Fun_013',
    scenario: 'Plural Pronoun Sentence',
    input: 'godaak minissu ethana vaedata dhaalaa thiyenne',
    expected: 'ගොඩාක් මිනිස්සු එතන වැඩට දාලා තියෙන්නෙ'
  },
  {
    id: 'Pos_Fun_014',
    scenario: 'Sentence containing currency',
    input: 'eeka Rs 75,000k vagee vunaa',
    expected: 'ඒක Rs 75,000ක් වගේ වුනා'
  },
  {
    id: 'Pos_Fun_015',
    scenario: 'Sentence containing time format',
    input: 'api 10.30 AM vithara vedhdhivath ethanata yamu',
    expected: 'අපි 10.30 AM විතර වෙද්දිවත් එතනට යමු'
  },
  {
    id: 'Pos_Fun_016',
    scenario: 'Sentence containing date format',
    input: '2026-10-12 venakota haemooma liyaapadhiQQchi venna oonee',
    expected: '2026-10-12 වෙනකොට හැමෝම ලියාපදිංචි වෙන්න ඕනේ'
  },
  {
    id: 'Pos_Fun_017',
    scenario: 'Repeated words for emphasis',
    input: 'oya godaak godaak lassanayi',
    expected: 'ඔය ගොඩාක් ගොඩාක් ලස්සනයි'
  },
  {
    id: 'Pos_Fun_018',
    scenario: 'Informal Slang Sentence',
    input: 'aayi dhavasaka hambavemu machaqq',
    expected: 'ආයි දවසක හම්බවෙමු මචං'
  },
  {
    id: 'Pos_Fun_019',
    scenario: 'Multi-line Singlish Input',
    input: 'oya enavadha maath ekka yanna , naeththan thaniyema yanavadha',
    expected: 'ඔය එනවද මාත් එක්ක යන්න , නැත්තන් තනියෙම යනවද'
  },
  {
    id: 'Pos_Fun_020',
    scenario: 'Long Paragraph',
    input: 'mama adha vaeda ivara venakota godaak havas unaa. meeting kihipayak thibbaa. eeva okkoma ivara karala. yaaluvoo ekka kanna eliyata giyaa. ethanin pitath venna podi velaavak giyaa. maqq ikmanata gedhara enavaa',
    expected: 'මම අද වැඩ ඉවර වෙනකොට ගොඩාක් හවස් උනා. meeting කිහිපයක් තිබ්බා. ඒව ඔක්කොම ඉවර කරල. යාලුවෝ එක්ක කන්න එලියට ගියා. එතනින් පිටත් වෙන්න පොඩි වෙලාවක් ගියා. මං ඉක්මනට ගෙදර එනවා'
  },
  {
    id: 'Pos_Fun_021',
    scenario: 'Question type Singlish sentence',
    input: 'oya kohomadha gedhara yannee?',
    expected: 'ඔය කොහොමද ගෙදර යන්නේ?'
  },
  {
    id: 'Pos_Fun_022',
    scenario: 'Informal Singlish phrasing',
    input: 'ubata mama kivvaa ooka karanna epaa kiyalaa',
    expected: 'උබට මම කිව්වා ඕක කරන්න එපා කියලා'
  },
  {
    id: 'Pos_Fun_023',
    scenario: 'Singlish with English abbreviations',
    input: 'mee mata ATM eken salli ganna oonee',
    expected: 'මේ මට ATM එකෙන් සල්ලි ගන්න ඕනේ'
  },
  {
    id: 'Pos_Fun_024',
    scenario: 'Multiple spaces in Singlish text',
    input: 'mama      heta     oyaalaa   gedhara    ennam',
    expected: 'මම      හෙට     ඔයාලා   ගෙදර    එන්නම්'
  },

  // ============================
  // Negative Functional Tests
  // ============================
  {
    id: 'Neg_Fun_01',
    scenario: 'Joined words',
    input: 'oyaakannaenavadhamaathekka',
    expected: ''
  },
  {
    id: 'Neg_Fun_02',
    scenario: 'Lengthening words',
    input: 'hariiiiiiii mama eeka karannam',
    expected: 'හරී මම ඒක කරන්නම්'
  },
  {
    id: 'Neg_Fun_03',
    scenario: 'Unsupported symbols',
    input: 'mama !@oyaata kiwwaa',
    expected: 'මම !@ඔයාට කිව්වා'
  },
  {
    id: 'Neg_Fun_04',
    scenario: 'Slang-heavy sentence',
    input: 'adoo machan supiri seen ekak',
    expected: 'අඩෝ මචන් සුපිරි Seen එකක්'
  },
  {
    id: 'Neg_Fun_05',
    scenario: 'Abbreviations / shorthand',
    input: 'mn oyata msg ekk dunn',
    expected: 'මං ඔයාට Msg එකක් දුන්න'
  },
  {
    id: 'Neg_Fun_06',
    scenario: 'Excessive punctuation',
    input: 'oya enne naa???!!!',
    expected: 'ඔය එන්නෙ නෑ'
  },
  {
    id: 'Neg_Fun_07',
    scenario: 'Homophones and ambiguous words',
    input: 'mama oyaava baDHAinavaa',
    expected: 'මම ඔයාව බඳිනවා'
  },
  {
    id: 'Neg_Fun_08',
    scenario: 'Long informal message with mixed elements',
    input: 'Mama kivvaa machaQQ ooka hariyana vaedaek nemei kiyalaa ehama unama waedak naa',
    expected: 'මම කිව්වා මචං ඕක හරියන වැඩැක් නෙමේ කියලා , එහම උනම වැඩක් නෑ'
  },
  {
    id: 'Neg_Fun_09',
    scenario: 'Multiple emojis in sentence',
    input: 'Mama kivvaa machaQQ ooka hariyana vaedaek nemei kiyalaa ehama unama waedak naa',
    expected: 'මම කිව්වා මචං ඕක හරියන වැඩැක් නෙමේ කියලා , එහම උනම වැඩක් නෑ'
  },
  {
    id: 'Neg_Fun_10',
    scenario: 'Unsupported Unicode characters',
    input: 'mama oyata kiwwa 你好',
    expected: 'මම ඔයාට කිව්වා'
  },

  // ============================
  // Negative UI Test
  // ============================
  {
    id: 'Neg_UI',
    scenario: 'Typing suggestion dropdown delays loading',
    input: 'mama o',
    expected: 'මම ඔ'
  }
];

test.describe('Swift Translator - Data Driven Tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
  });

  for (const tc of testCases) {
    test(`${tc.id} - ${tc.scenario}`, async ({ page }) => {

      const inputSelector = 'textarea[placeholder="Input Your Singlish Text Here."]';

      // Fill input
      await page.fill(inputSelector, tc.input);

      // Wait for auto-translation to occur
      await page.waitForTimeout(3000);

      // Get output from the first Sinhala output div (the first one with 'whitespace-pre-wrap')
      const outputDiv = page.locator('div.whitespace-pre-wrap').first();
      const outputText = await outputDiv.textContent() || '';
      
      console.log(`[${tc.id}] Input: "${tc.input}"`);
      console.log(`[${tc.id}] Output: "${outputText.trim()}"`);

      // Assertion
      if (tc.expected) {
        try {
          expect(outputText).toContain(tc.expected);
        } catch (err) {
          console.log(`❌ [${tc.id}] FAILED: Expected "${tc.expected}" but got "${outputText.trim()}"`);
          await page.screenshot({ path: `screenshots/${tc.id}.png` });
          throw err;
        }
      } else {
        expect(outputText.trim().length).toBeGreaterThan(0);
      }
    });
  }

});