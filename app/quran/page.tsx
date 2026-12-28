import d from '../../data/index.json'
import Search from './Search'
export const metadata={title:'Surah index and search'}
export default function P(){return <Search d={d}/>}
