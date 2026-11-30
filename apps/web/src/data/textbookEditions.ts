export const NAER_TEXTBOOK_LIST = 'https://textbooks.naer.edu.tw/DownLoadFile.aspx?ASParam=TUZIRSs3NSUyNjglMjQlN2QlMTglMDYlMDclMDAlMDQlMWQlMWF5JTdlJTEwJTdkYXRtJTFjd3IlMGUlMWIlMWMlMWElMDIlMTElN2V3JTEyc3MlMWYlMDklMDYlMGYlMDclMTUlMWR0';

type EditionGroup = { books: string[]; volumes: string[]; subject?: string };

const volumes = ['第一冊', '第二冊', '第三冊', '第四冊', '第五冊', '第六冊'];
const pair = ['上冊', '下冊'];
const single = ['全一冊'];
const englishBooks = ['東大 A 版', '東大 B 版', '東大 C 版', '創新', '翰林 B 版', '龍騰 A 版', '龍騰 B 版'];
const physicsBooks = ['台科大', '科友', '啟英', '創新', '翔宇', '翔宇乙版', '漢樺', '龍騰'];

/** 國教院 115 學年度第 1 學期清冊，115/07/01 更新。用書資訊依冊次列出。 */
export const textbookEditions: Record<string, EditionGroup[]> = {
  chinese: [{ books: ['全華', '東大', '創新', '翰林', '龍騰'], volumes }],
  english: [{ books: englishBooks, volumes }, { books: ['翰林 C 版'], volumes: volumes.slice(0, 3) }],
  'math-c': [{ books: ['全華', '東大', '信樺', '啟芳', '創新', '翔宇', '龍騰'], volumes: volumes.slice(0, 4) }],
  physics: [{ books: physicsBooks, volumes: pair }, { books: ['育才'], volumes: ['上冊'] }],
  chemistry: [{ books: ['台科大', '育達', '科友', '啟芳', '創新', '翔宇', '龍騰'], volumes: single }, { books: ['復文'], volumes: pair }],
  history: [{ books: ['育達', '育達乙版', '東大', '創新', '翔宇', '漢樺', '龍騰'], volumes: single }],
  geography: [{ books: ['育達', '育達乙版', '東大', '創新', '翔宇', '翔宇乙版', '漢樺', '龍騰'], volumes: single }],
  civics: [{ books: ['育達', '育達乙版', '東大', '信樺', '啟英', '創新', '翔宇', '新文京', '漢樺', '龍騰'], volumes: single }],
  mechanics: [{ books: ['台科大', '弘揚', '旭營', '復文'], volumes: pair }],
  materials: [{ books: ['旭營'], volumes: pair }],
  surveying: [{ books: ['台科大', '旭營'], volumes: pair }],
  drafting: [{ books: ['台科大', '弘揚', '旭營'], volumes: pair }, { subject: '建築製圖實習', books: ['旭營'], volumes: single }],
  extensions: [
    { subject: '土木建築工程與技術概論', books: ['台科大'], volumes: single },
    { subject: '構造與施工法', books: ['台科大', '旭營'], volumes: single },
    { subject: '電腦輔助製圖實習', books: ['台科大'], volumes: pair },
    { subject: '設計與技術實習', books: ['台科大'], volumes: pair },
    { subject: '營建技術實習', books: ['旭營'], volumes: pair },
    { subject: '工程測量實習', books: ['旭營'], volumes: single },
    { subject: '地形測量實習', books: ['旭營'], volumes: single },
  ],
};
