import type {Locale} from './i18n';
type OccasionCopy={heading:string;note:string;items:readonly {title:string;body:string}[]};
export const cateringOccasions:Record<Locale,OccasionCopy>={
 en:{heading:'Good Food for Every Occasion',note:'Occasion images are illustrative. We provide food only, without on-site service.',items:[
  {title:'Family Gatherings',body:'Familiar Nyonya flavours for reunions and meals shared with loved ones.'},
  {title:'Corporate Occasions',body:'Food for team lunches, office celebrations and company gatherings.'},
  {title:'Parties & Celebrations',body:'Bring people together over food for birthdays and special moments.'}
 ]},
 zh:{heading:'为不同相聚时刻准备好滋味',note:'图片仅作场景示意。我们只提供食物，不包含现场服务。',items:[
  {title:'家庭聚会',body:'以熟悉的娘惹风味，陪伴家人团聚与共享美食的时光。'},
  {title:'公司活动',body:'为团队午餐、办公室庆祝和公司聚会准备美味餐点。'},
  {title:'派对与庆祝',body:'用美食串联生日派对与值得庆祝的特别时刻。'}
 ]},
 ms:{heading:'Hidangan untuk Setiap Majlis',note:'Gambar adalah ilustrasi suasana majlis. Kami menyediakan makanan sahaja, tanpa perkhidmatan di lokasi.',items:[
  {title:'Pertemuan Keluarga',body:'Cita rasa Nyonya yang akrab untuk pertemuan dan hidangan bersama keluarga tersayang.'},
  {title:'Acara Korporat',body:'Makanan untuk makan tengah hari pasukan, sambutan pejabat dan pertemuan syarikat.'},
  {title:'Parti & Sambutan',body:'Raikan hari lahir dan detik istimewa dengan makanan yang dinikmati bersama.'}
 ]},
 ko:{heading:'다양한 모임을 위한 맛있는 음식',note:'사진은 모임 분위기를 보여주는 참고 이미지입니다. 음식만 제공하며 현장 서비스는 포함되지 않습니다.',items:[
  {title:'가족 모임',body:'가족과 함께하는 식탁에 친숙한 뇨냐의 맛을 더해 보세요.'},
  {title:'기업 행사',body:'팀 점심, 사내 축하 행사와 회사 모임을 위한 음식입니다.'},
  {title:'파티와 축하 모임',body:'생일과 특별한 순간을 함께 나누는 음식으로 더욱 즐겁게 만들어 보세요.'}
 ]},
 ja:{heading:'さまざまな集まりに、おいしい料理を',note:'写真はご利用シーンのイメージです。お料理のみのご提供で、会場サービスは含まれません。',items:[
  {title:'ご家族の集まり',body:'家族が集う食卓に、親しみのあるニョニャの味を。'},
  {title:'企業イベント',body:'チームランチ、オフィスでのお祝い、会社の集まりに。'},
  {title:'パーティー・お祝い',body:'誕生日や特別なひとときを、皆さまで囲む料理とともに。'}
 ]}
};
