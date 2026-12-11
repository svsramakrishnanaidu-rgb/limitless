import { classifyComplexity, retrieveContext } from '../lib/ai/retrieval'

const query = process.argv.slice(2).join(' ') || 'tulasi'
console.log(`Query class: ${classifyComplexity(query)}`)
console.log(retrieveContext(query) || 'No searchable terms.')
