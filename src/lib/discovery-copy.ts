import { taiwanCopy } from "@/i18n/traditional";
import type { Locale } from '@/i18n/config';

const en = {
  titleEntry: 'Find a trip by title', placeEntry: 'Explore by region', unsure: 'Not sure where to start?',
  showsIntro: 'Start with a story you love. Choose a region to find the places and travel guides connected to it.',
  placesIntro: 'Find places by region or name, then open a place for its screen connections and practical visiting information.',
  search: 'Search', showQuery: 'Title, Korean title or region', placeQuery: 'Place, Korean name or area',
  region: 'Region', type: 'Place type', platform: 'Platform', status: 'Collection', all: 'All', apply: 'Show results', clear: 'Clear filters',
  empty: 'No matches for these choices.', retry: 'Try a shorter name or clear the filters.',
  showLink: 'Explore screen-inspired trips', placeLink: 'Explore places', map: 'Open the map',
  results: 'results', places: 'places', lens: 'Korea Lens guides', guides: 'Place guides',
  regionIntro: 'Choose a region to see its places. The counts below reflect the current place catalog.',
  unknown: 'Unknown filter',
};
export const DISCOVERY_COPY: Record<Locale, typeof en> = {
  en,
  ko: { titleEntry:'작품으로 여행 찾기',placeEntry:'지역으로 장소 찾기',unsure:'어디부터 고를지 모르겠다면?',showsIntro:'좋아한 작품에서 시작하세요. 지역을 고르면 연결된 장소와 여행 가이드를 찾을 수 있습니다.',placesIntro:'지역이나 이름으로 장소를 찾고, 작품과의 연결과 방문 정보를 확인하세요.',search:'검색',showQuery:'작품명·한국어 제목·지역',placeQuery:'장소명·한국어 이름·동네',region:'지역',type:'장소 종류',platform:'플랫폼',status:'컬렉션',all:'전체',apply:'결과 보기',clear:'조건 초기화',empty:'이 조건에 맞는 결과가 없습니다.',retry:'이름을 짧게 검색하거나 조건을 초기화해 보세요.',showLink:'작품으로 여행 찾기',placeLink:'장소 찾기',map:'전체 지도 보기',results:'개 결과',places:'개 장소',lens:'편의 Korea Lens',guides:'장소 가이드',regionIntro:'지역을 고르면 해당 장소 목록으로 이동합니다. 장소 수는 현재 등록된 데이터 기준입니다.',unknown:'알 수 없는 조건' },
  ja: { titleEntry:'作品から旅を探す',placeEntry:'地域から場所を探す',unsure:'何から選べばよいか迷ったら',showsIntro:'好きな作品から始めましょう。地域を選ぶと、関連する場所と旅行ガイドを探せます。',placesIntro:'地域や名前で場所を探し、作品とのつながりや訪問情報を確認しましょう。',search:'検索',showQuery:'作品名・韓国語の題名・地域',placeQuery:'場所名・韓国語名・エリア',region:'地域',type:'場所の種類',platform:'配信サービス',status:'コレクション',all:'すべて',apply:'結果を表示',clear:'条件をリセット',empty:'この条件に合う結果はありません。',retry:'短い名前で検索するか、条件をリセットしてください。',showLink:'作品から旅を探す',placeLink:'場所を探す',map:'全体地図を開く',results:'件',places:'か所',lens:'件の Korea Lens',guides:'場所ガイド',regionIntro:'地域を選ぶと場所の一覧が開きます。件数は現在の登録情報に基づきます。',unknown:'不明な条件' },
  zh: { titleEntry:'跟着作品找旅行',placeEntry:'按地区找地点',unsure:'不知道从哪里开始？',showsIntro:'从喜欢的作品出发。选择地区，寻找相关地点和旅行指南。',placesIntro:'按地区或名称查找地点，了解作品关联和实际参观信息。',search:'搜索',showQuery:'作品名、韩文标题或地区',placeQuery:'地点名、韩文名或街区',region:'地区',type:'地点类型',platform:'平台',status:'分类',all:'全部',apply:'查看结果',clear:'清除筛选',empty:'没有符合这些条件的结果。',retry:'请缩短搜索词或清除筛选。',showLink:'跟着作品找旅行',placeLink:'探索地点',map:'打开完整地图',results:'个结果',places:'个地点',lens:'篇 Korea Lens',guides:'地点指南',regionIntro:'选择地区查看地点列表。数量来自当前地点资料。',unknown:'未知筛选条件' }, "zh-hant": taiwanCopy({ titleEntry:'跟着作品找旅行',placeEntry:'按地区找地点',unsure:'不知道从哪里开始？',showsIntro:'从喜欢的作品出发。选择地区，寻找相关地点和旅行指南。',placesIntro:'按地区或名称查找地点，了解作品关联和实际参观信息。',search:'搜索',showQuery:'作品名、韩文标题或地区',placeQuery:'地点名、韩文名或街区',region:'地区',type:'地点类型',platform:'平台',status:'分类',all:'全部',apply:'查看结果',clear:'清除筛选',empty:'没有符合这些条件的结果。',retry:'请缩短搜索词或清除筛选。',showLink:'跟着作品找旅行',placeLink:'探索地点',map:'打开完整地图',results:'个结果',places:'个地点',lens:'篇 Korea Lens',guides:'地点指南',regionIntro:'选择地区查看地点列表。数量来自当前地点资料。',unknown:'未知筛选条件' }),
  es: { titleEntry:'Encuentra un viaje por título',placeEntry:'Explora por región',unsure:'¿No sabes por dónde empezar?',showsIntro:'Empieza con una historia que te guste. Elige una región para encontrar sus lugares y guías de viaje.',placesIntro:'Busca lugares por región o nombre y consulta su conexión con las obras y la información de visita.',search:'Buscar',showQuery:'Título, título coreano o región',placeQuery:'Lugar, nombre coreano o zona',region:'Región',type:'Tipo de lugar',platform:'Plataforma',status:'Colección',all:'Todos',apply:'Ver resultados',clear:'Borrar filtros',empty:'No hay resultados para estas opciones.',retry:'Prueba un nombre más corto o borra los filtros.',showLink:'Explorar viajes de pantalla',placeLink:'Explorar lugares',map:'Abrir el mapa completo',results:'resultados',places:'lugares',lens:'guías Korea Lens',guides:'Guías de lugares',regionIntro:'Elige una región para ver sus lugares. Las cifras corresponden al catálogo actual.',unknown:'Filtro desconocido' },
};

export function discoveryCount(locale: Locale, kind: 'results' | 'places' | 'lens', count: number) {
  const singular = { en: { results: 'result', places: 'place', lens: 'Korea Lens guide' }, es: { results: 'resultado', places: 'lugar', lens: 'guía Korea Lens' } };
  const label = count === 1 && (locale === 'en' || locale === 'es') ? singular[locale][kind] : DISCOVERY_COPY[locale][kind];
  return `${count} ${label}`;
}
