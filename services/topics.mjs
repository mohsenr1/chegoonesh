import {readFileSync} from 'node:fs'
export const topicIds=new Set(JSON.parse(readFileSync(new URL('../dist/topics.json',import.meta.url),'utf8')))
