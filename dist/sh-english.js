'use strict';
// 上海一年级英语（沪教版，五四学制）。按上下册各 10 个单元的主题选词并适当拓展，供游戏认读练习。
// 市教委用书目录（上册 SD-XS-2024001，下册 SD-XS-2024002）：
// https://edu.sh.gov.cn/cmsres/7a/7aed3909441a4c849d5d78b8d914f4fb/00e155989221056fb74efd6f967939f0.pdf
// https://www.pudong.gov.cn/zwgk/zwgk_zfxxgkml_atc_tz/2025/364/349212/b8259ad9634849d2b0f2a01e4772aa4c.pdf
// 上海科技教育出版社同步字帖的单元目录：
// https://www.sste.com/index.php/subbooks12/3523.html
// https://sste.com/index.php/subbooks12/3378.html
const shEnglish = [
  [ // 上册
    ['问声好',
      'hi|嗨|hāi', 'bye|再见|zài jiàn', 'morning|早晨|zǎo chen', 'afternoon|下午|xià wǔ',
      'evening|傍晚|bàng wǎn', 'good|好的|hǎo de', 'please|请|qǐng', 'thanks|谢谢|xiè xie'],
    ['新朋友',
      'hello|你好|nǐ hǎo', 'name|名字|míng zi', 'friend|朋友|péng you', 'welcome|欢迎|huān yíng',
      'I|我|wǒ', 'you|你|nǐ', 'boy|男孩|nán hái', 'girl|女孩|nǚ hái'],
    ['我的书包',
      'book|书|shū', 'pencil|铅笔|qiān bǐ', 'ruler|尺子|chǐ zi', 'schoolbag|书包|shū bāo',
      'eraser|橡皮|xiàng pí', 'pen|钢笔|gāng bǐ', 'crayon|蜡笔|là bǐ', 'pack|打包|dǎ bāo'],
    ['我的教室',
      'door|门|mén', 'window|窗户|chuāng hu', 'chair|椅子|yǐ zi', 'desk|课桌|kè zhuō',
      'classroom|教室|jiào shì', 'floor|地板|dì bǎn', 'light|灯|dēng', 'on duty|值日|zhí rì'],
    ['可爱的脸',
      'face|脸|liǎn', 'eye|眼睛|yǎn jing', 'nose|鼻子|bí zi', 'ear|耳朵|ěr duo',
      'mouth|嘴巴|zuǐ ba', 'hair|头发|tóu fa', 'tooth|牙齿|yá chǐ', 'smile|微笑|wēi xiào'],
    ['我的家人',
      'family|家人|jiā rén', 'mum|妈妈|mā ma', 'dad|爸爸|bà ba', 'baby|宝宝|bǎo bao',
      'sister|姐姐|jiě jie', 'brother|哥哥|gē ge', 'grandpa|爷爷|yé ye', 'grandma|奶奶|nǎi nai'],
    ['动物朋友',
      'cat|猫|māo', 'dog|狗|gǒu', 'horse|马|mǎ', 'cow|奶牛|nǎi niú',
      'duck|鸭子|yā zi', 'goat|山羊|shān yáng', 'animal|动物|dòng wù', 'helpful|有帮助的|yǒu bāng zhù de'],
    ['勇敢试试',
      'bird|小鸟|xiǎo niǎo', 'hill|小山|xiǎo shān', 'wing|翅膀|chì bǎng', 'nest|鸟巢|niǎo cháo',
      'fly away|飞走|fēi zǒu', 'come back|回来|huí lái', 'brave|勇敢的|yǒng gǎn de', 'try|尝试|cháng shì'],
    ['我能行',
      'wash|洗|xǐ', 'tie|系上|jì shàng', 'shoelace|鞋带|xié dài', 'photo|照片|zhào piàn',
      'cook|做饭|zuò fàn', 'sing|唱歌|chàng gē', 'draw|画画|huà huà', 'dance|跳舞|tiào wǔ'],
    ['趣味数字',
      'one|一|yī', 'two|二|èr', 'three|三|sān', 'four|四|sì',
      'five|五|wǔ', 'six|六|liù', 'number|数字|shù zì', 'count|数数|shǔ shù']
  ],
  [ // 下册
    ['开学心情',
      'happy|开心的|kāi xīn de', 'sad|难过的|nán guò de', 'fine|身体好|shēn tǐ hǎo', 'great|很棒|hěn bàng',
      'busy|忙碌的|máng lù de', 'tired|累的|lèi de', 'hungry|饿的|è de', 'thirsty|口渴的|kǒu kě de'],
    ['午餐时间',
      'lunch|午餐|wǔ cān', 'rice|米饭|mǐ fàn', 'soup|汤|tāng', 'egg|鸡蛋|jī dàn',
      'meatball|肉丸|ròu wán', 'noodles|面条|miàn tiáo', 'vegetable|蔬菜|shū cài', 'apple|苹果|píng guǒ'],
    ['公园色彩',
      'colour|颜色|yán sè', 'red|红色|hóng sè', 'green|绿色|lǜ sè', 'yellow|黄色|huáng sè',
      'blue|蓝色|lán sè', 'flower|花|huā', 'grass|草|cǎo', 'tree|树|shù'],
    ['操场上',
      'slide|滑梯|huá tī', 'swing|秋千|qiū qiān', 'seesaw|跷跷板|qiāo qiāo bǎn', 'ball|球|qiú',
      'run|跑|pǎo', 'jump|跳|tiào', 'climb|爬|pá', 'careful|小心的|xiǎo xīn de'],
    ['看天气',
      'sunny|晴朗的|qíng lǎng de', 'cloudy|多云的|duō yún de', 'rainy|下雨的|xià yǔ de', 'snowy|下雪的|xià xuě de',
      'windy|有风的|yǒu fēng de', 'hot|热的|rè de', 'cold|冷的|lěng de', 'weather|天气|tiān qì'],
    ['穿衣服',
      'hat|帽子|mào zi', 'coat|外套|wài tào', 'shirt|衬衫|chèn shān', 'skirt|半身裙|bàn shēn qún',
      'dress|连衣裙|lián yī qún', 'trousers|长裤|cháng kù', 'shoe|鞋子|xié zi', 'sock|短袜|duǎn wà'],
    ['放学以后',
      'game|游戏|yóu xì', 'play|玩耍|wán shuǎ', 'ready|准备好|zhǔn bèi hǎo', 'skip rope|跳绳|tiào shéng',
      'hide|躲藏|duǒ cáng', 'seek|寻找|xún zhǎo', 'throw|扔|rēng', 'sandbag|沙包|shā bāo'],
    ['交通安全',
      'stop|停下|tíng xià', 'go|走|zǒu', 'wait|等待|děng dài', 'road|马路|mǎ lù',
      'red light|红灯|hóng dēng', 'cross|穿过|chuān guò', 'left|左边|zuǒ bian', 'right|右边|yòu bian'],
    ['看动物',
      'elephant|大象|dà xiàng', 'monkey|猴子|hóu zi', 'tiger|老虎|lǎo hǔ', 'panda|熊猫|xióng māo',
      'rabbit|兔子|tù zi', 'fish|鱼|yú', 'tail|尾巴|wěi ba', 'swim|游泳|yóu yǒng'],
    ['玩具屋',
      'toy|玩具|wán jù', 'doll|玩偶|wán ǒu', 'robot|机器人|jī qì rén', 'kite|风筝|fēng zheng',
      'toy car|玩具车|wán jù chē', 'train|火车|huǒ chē', 'drum|鼓|gǔ', 'blocks|积木|jī mù']
  ]
].map(term => term.map(([name, ...entries]) => ({
  name,
  words: entries.map(entry => {
    const [en, zh, py] = entry.split('|');
    return {zh, py, en};
  })
})));
