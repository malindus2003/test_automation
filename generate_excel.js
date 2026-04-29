const ExcelJS = require('exceljs');
const fs = require('fs');

const rationales = {
  "Question forms": "Rationale: The overall message is a question.",
  "Command forms": "Rationale: Input is given as a command.",
  "Greetings": "Rationale: Input contains common greetings.",
  "Requests": "Rationale: Input is a formal or informal request.",
  "Responses": "Rationale: Input is a response to a previous message.",
  "Repeated Words": "Rationale: Words are repeated for emphasis as common in Singlish.",
  "Inputs with Punctuation Marks": "Rationale: It uses punctuation such as ..., !, or ?.",
  "Romanization / Spelling Variants": "Rationale: Uses informal spelling variations.",
  "Isolated English Word Insertions in Singlish": "Rationale: Single English words are inserted.",
  "Multi-Word English Phrases in Singlish": "Rationale: English phrases are used within Singlish.",
  "English Digital Terms in Singlish": "Rationale: Contains digital terms like email, msg.",
  "Platform/App Names in Singlish": "Rationale: Includes app names like FB, Zoom.",
  "English Abbreviations/Acronyms in Singlish": "Rationale: Uses abbreviations like GDP, NASA.",
  "English Clipped Forms in Singlish": "Rationale: Uses clipped forms like maths, gym.",
  "Place Names Embedded in Singlish": "Rationale: Includes specific place names.",
  "Person Names Embedded in Singlish": "Rationale: Includes specific person names.",
  "Inputs with Numbers and Numeric Suffixes": "Rationale: Contains numbers with suffixes like 3denek.",
  "Inputs with Currency": "Rationale: Includes currency symbols and amounts.",
  "Inputs with Time Formats": "Rationale: Includes specific time formats like 8:30am.",
  "Inputs with Dates": "Rationale: Includes specific dates.",
  "Inputs with Unit of Measurements": "Rationale: Includes units like kg, km.",
  "Inputs with Slang and Casual Phrasing": "Rationale: Uses slang words like mchan, dial.",
  "Online Indentifiers in Singlish": "Rationale: Includes URLs or email addresses.",
  "Inputs Containing Emojis": "Rationale: Contains emojis at the end of the sentence."
};

async function generate() {
  const data = JSON.parse(fs.readFileSync('test-results-final.json', 'utf8'));
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet('Test Cases');

  worksheet.columns = [
    { header: 'TC ID', key: 'id', width: 12 },
    { header: 'Input length', key: 'len', width: 12 },
    { header: 'type', key: 'type', width: 30 },
    { header: 'Input', key: 'input', width: 40 },
    { header: 'Expected output', key: 'expected', width: 40 },
    { header: 'Actual output', key: 'actual', width: 40 },
    { header: 'Status', key: 'status', width: 10 },
    { header: 'Singlish input types covered', key: 'typeCovered', width: 30 },
    { header: 'Evidence or rationale for the input type covered', key: 'rationale', width: 50 },
  ];

  // Add styles to header
  worksheet.getRow(1).font = { bold: true };
  worksheet.getRow(1).fill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'FFD3D3D3' }
  };

  data.forEach(item => {
    const inputLen = item.input.length;
    let lenTag = 'S';
    if (inputLen > 299) lenTag = 'L';
    else if (inputLen > 30) lenTag = 'M';

    worksheet.addRow({
      id: item.id,
      len: lenTag,
      type: item.type,
      input: item.input,
      expected: item.expected,
      actual: item.actual,
      status: item.status,
      typeCovered: item.type,
      rationale: rationales[item.type] || "Rationale: Informal Singlish transliteration testing."
    });
  });

  await workbook.xlsx.writeFile('Assignment 1 - Test cases.xlsx');
  console.log('Excel file generated: Assignment 1 - Test cases.xlsx');
}

generate();
