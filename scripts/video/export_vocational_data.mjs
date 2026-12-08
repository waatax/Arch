import fs from 'node:fs';
import path from 'node:path';
import { loadTsModule, repoRoot } from '../lib/load-ts-module.mjs';

const [{ allSubjects }, { getConceptVisuals }, { getTopicDeepKnowledge }, { getTopicRealLifeGuide }, { ALL_HIGH_SCHOOL_VIDEOS }, { chineseWriting, englishWritten }] = await Promise.all([
  loadTsModule('apps/web/src/data/subjects.ts'),
  loadTsModule('apps/web/src/data/conceptVisuals/index.ts'),
  loadTsModule('apps/web/src/lib/pedagogy/topicKnowledgeExpander.ts'),
  loadTsModule('apps/web/src/lib/pedagogy/realLifeHelpers.ts'),
  loadTsModule('apps/web/src/data/youtubeVideos.ts'),
  loadTsModule('apps/web/src/data/examWrittenPractice.ts'),
]);

const episodeIds = new Map(ALL_HIGH_SCHOOL_VIDEOS.filter((entry) => !entry.isExtraTcteChapter)
  .map((entry) => [`${entry.subjectSlug}/${entry.topicSlug}`, entry.episodeCode]));
const enriched = {};
const writtenByTopic = {
  'chinese/writing-expression': chineseWriting[0],
  'english/translation-writing': englishWritten[0],
};
for (const subject of allSubjects) {
  for (const topic of subject.topics) {
    const key = `${subject.slug}/${topic.slug}`;
    const episodeId = episodeIds.get(key);
    if (!episodeId) throw new Error(`Missing video code for ${key}`);
    enriched[key] = {
      episodeId,
      realLife: getTopicRealLifeGuide(subject.slug, topic.slug),
      deepKnowledge: getTopicDeepKnowledge(subject.slug, topic.slug),
      conceptVisuals: getConceptVisuals(subject.slug, topic.slug),
      writtenPractice: writtenByTopic[key],
    };
  }
}
const target = path.join(repoRoot, 'tmp/video_build/all_curriculum_data_v4.json');
fs.mkdirSync(path.dirname(target), { recursive: true });
fs.writeFileSync(target, JSON.stringify({ allSubjects, enriched }));
console.log(`${allSubjects.length} 科，${Object.keys(enriched).length} 個主題 → ${target}`);
