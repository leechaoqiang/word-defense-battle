'use strict';
// 上海小学语文。参考统编教材和上海配套目录选编，每关 8 个字词，含同主题拓展词。
// 一年级
// 上册主题与拼音教学 https://www.pep.com.cn/bks/xxyw/jzjd/202505/W020250531415592673618.pdf
// 上海科技教育出版社的配套目录 https://www.sste.com/subbooks12/3521.html
// 下册主题 https://sste.com/subbooks12/3377.html
const shChinese = [
  [
    ['初识汉字', [
      ['天','tiān','sky'], ['人','rén','person'], ['你','nǐ','you'], ['我','wǒ','I'],
      ['口','kǒu','mouth'], ['耳','ěr','ear'], ['手','shǒu','hand'], ['足','zú','foot']
    ]],
    ['单韵母', [
      ['爸爸','bà ba','dad'], ['妈妈','mā ma','mum'], ['坡','pō','slope'], ['鹅','é','goose'],
      ['泥土','ní tǔ','soil'], ['马路','mǎ lù','road'], ['木马','mù mǎ','toy horse'], ['驴','lǘ','donkey']
    ]],
    ['声母伙伴', [
      ['哥哥','gē ge','big brother'], ['弟弟','dì di','little brother'], ['荷花','hé huā','lotus'],
      ['下棋','xià qí','play chess'], ['积木','jī mù','blocks'], ['丝瓜','sī guā','loofah'],
      ['读书','dú shū','read'], ['大雾','dà wù','thick fog']
    ]],
    ['韵母乐园', [
      ['白菜','bái cài','cabbage'], ['水杯','shuǐ bēi','cup'], ['小牛','xiǎo niú','calf'],
      ['雪花','xuě huā','snowflake'], ['蓝天','lán tiān','blue sky'], ['白云','bái yún','white cloud'],
      ['台灯','tái dēng','lamp'], ['星星','xīng xing','star']
    ]],
    ['四季美景', [
      ['秋天','qiū tiān','autumn'], ['树叶','shù yè','leaf'], ['大雁','dà yàn','wild goose'],
      ['采莲','cǎi lián','pick lotus'], ['雪地','xuě dì','snowy ground'], ['画家','huà jiā','artist'],
      ['竹叶','zhú yè','bamboo leaf'], ['四季','sì jì','four seasons']
    ]],
    ['上学去', [
      ['书包','shū bāo','schoolbag'], ['课本','kè běn','textbook'], ['尺子','chǐ zi','ruler'],
      ['铅笔','qiān bǐ','pencil'], ['橡皮','xiàng pí','eraser'], ['国旗','guó qí','national flag'],
      ['国歌','guó gē','anthem'], ['立正','lì zhèng','stand straight']
    ]],
    ['看影子', [
      ['小船','xiǎo chuán','boat'], ['月牙','yuè yá','crescent moon'], ['影子','yǐng zi','shadow'],
      ['前','qián','front'], ['后','hòu','back'], ['左','zuǒ','left'], ['右','yòu','right'],
      ['双手','shuāng shǒu','both hands']
    ]],
    ['森林故事', [
      ['尾巴','wěi ba','tail'], ['松鼠','sōng shǔ','squirrel'], ['孔雀','kǒng què','peacock'],
      ['兔子','tù zi','rabbit'], ['乌鸦','wū yā','crow'], ['瓶子','píng zi','bottle'],
      ['石头','shí tou','stone'], ['喝水','hē shuǐ','drink water']
    ]]
  ],
  [
    ['四季池塘', [
      ['春风','chūn fēng','spring breeze'], ['夏雨','xià yǔ','summer rain'],
      ['秋霜','qiū shuāng','autumn frost'], ['冬雪','dōng xuě','winter snow'],
      ['青蛙','qīng wā','frog'], ['清水','qīng shuǐ','clear water'],
      ['晴天','qíng tiān','sunny day'], ['眼睛','yǎn jing','eyes']
    ]],
    ['看祖国', [
      ['水井','shuǐ jǐng','well'], ['村子','cūn zi','village'], ['小路','xiǎo lù','path'],
      ['广场','guǎng chǎng','square'], ['北京','Běi jīng','Beijing'], ['上海','Shàng hǎi','Shanghai'],
      ['雪山','xuě shān','snowy peak'], ['天山','Tiān shān','Tianshan']
    ]],
    ['小伙伴', [
      ['公鸡','gōng jī','rooster'], ['鸭子','yā zi','duck'], ['小河','xiǎo hé','stream'],
      ['喜鹊','xǐ què','magpie'], ['鸟窝','niǎo wō','nest'], ['邻居','lín jū','neighbour'],
      ['伙伴','huǒ bàn','pal'], ['快乐','kuài lè','happy']
    ]],
    ['月夜思乡', [
      ['明月','míng yuè','bright moon'], ['月光','yuè guāng','moonlight'],
      ['故乡','gù xiāng','hometown'], ['夜色','yè sè','night scene'],
      ['胆子','dǎn zi','courage'], ['外婆','wài pó','grandma'], ['粽子','zòng zi','rice dumpling'],
      ['红豆','hóng dòu','red bean']
    ]],
    ['操场内外', [
      ['蜻蜓','qīng tíng','dragonfly'], ['蝴蝶','hú dié','butterfly'], ['蚯蚓','qiū yǐn','earthworm'],
      ['蚂蚁','mǎ yǐ','ant'], ['操场','cāo chǎng','playground'], ['跳高','tiào gāo','high jump'],
      ['跑步','pǎo bù','run'], ['打球','dǎ qiú','play ball']
    ]],
    ['夏日水边', [
      ['泉水','quán shuǐ','spring water'], ['浪花','làng huā','sea spray'], ['贝壳','bèi ké','shell'],
      ['沙滩','shā tān','beach'], ['荷叶','hé yè','lotus leaf'], ['水珠','shuǐ zhū','drop of water'],
      ['乌云','wū yún','dark cloud'], ['下雨','xià yǔ','rain']
    ]],
    ['生活故事', [
      ['文具','wén jù','stationery'], ['书本','shū běn','books'], ['闹钟','nào zhōng','alarm clock'],
      ['分钟','fēn zhōng','minute'], ['上学','shàng xué','go to school'], ['迟到','chí dào','be late'],
      ['玉米','yù mǐ','corn'], ['西瓜','xī guā','watermelon']
    ]],
    ['动物帮手', [
      ['棉花','mián huā','cotton'], ['姑娘','gū niang','girl'], ['生病','shēng bìng','fall ill'],
      ['医生','yī shēng','doctor'], ['燕子','yàn zi','swallow'], ['瓢虫','piáo chóng','ladybird'],
      ['壁虎','bì hǔ','gecko'], ['蚊子','wén zi','mosquito']
    ]]
  ]
].map(term => term.map(([name, entries]) => ({
  name, words: entries.map(([zh, py, en]) => ({zh, py, en}))
})));

// 二至五年级按年级、上下册顺序接在一年级后，保留原有学期编号。
// 每行一关。用斜线分隔主题和词卡，用竖线分隔词语、拼音及简短释义。
shChinese.push(...[
  // 二年级上册 https://www.sste.com/subbooks12/3522.html
  [
    '自然奥秘/蝌蚪|kē dǒu|tadpole/池塘|chí táng|pond/脑袋|nǎo dai|head/肚皮|dù pí|belly/水滴|shuǐ dī|droplet/冰雹|bīng báo|hail/种子|zhǒng zi|seed/蒲公英|pú gōng yīng|dandelion',
    '田园四季/帆船|fān chuán|sailboat/稻田|dào tián|rice field/梧桐|wú tóng|parasol tree/枫树|fēng shù|maple/麦苗|mài miáo|wheat shoot/插秧|chā yāng|plant rice/农忙|nóng máng|busy season/丰收|fēng shōu|good harvest',
    '童年趣事/彩虹|cǎi hóng|rainbow/雨伞|yǔ sǎn|umbrella/镜子|jìng zi|mirror/外公|wài gōng|grandpa/小院|xiǎo yuàn|yard/夜空|yè kōng|night sky/北斗星|Běi dǒu xīng|Big Dipper/星座|xīng zuò|constellation',
    '秀美山河/黄河|Huáng hé|Yellow River/瀑布|pù bù|waterfall/奇石|qí shí|odd rock/山峰|shān fēng|peak/湖面|hú miàn|lake surface/小岛|xiǎo dǎo|islet/葡萄|pú tao|grape/山谷|shān gǔ|valley',
    '小小寓言/井口|jǐng kǒu|well opening/井沿|jǐng yán|well rim/无边|wú biān|endless/山脚|shān jiǎo|foothill/寒风|hán fēng|cold wind/懒惰|lǎn duò|lazy/葫芦|hú lu|gourd/蚜虫|yá chóng|aphid',
    '难忘故事/油灯|yóu dēng|oil lamp/深夜|shēn yè|late night/扁担|biǎn dan|carrying pole/粮食|liáng shi|grain/队伍|duì wu|team/泼水|pō shuǐ|splash water/花瓣|huā bàn|petal/难忘|nán wàng|memorable',
    '冬日想象/山寺|shān sì|hill temple/田野|tián yě|fields/苍天|cāng tiān|heavens/浓雾|nóng wù|thick fog/海岸|hǎi àn|coast/雪人|xuě rén|snowman/暖和|nuǎn huo|warm/水汽|shuǐ qì|water vapour',
    '相处有道/称赞|chēng zàn|praise/刺猬|cì wei|hedgehog/木板|mù bǎn|plank/纸船|zhǐ chuán|paper boat/风筝|fēng zheng|kite/祝福|zhù fú|blessing/和好|hé hǎo|make up/分享|fēn xiǎng|share'
  ],
  // 二年级下册 https://www.sste.com/index.php/subbooks12/3380.html
  [
    '寻找春天/柳枝|liǔ zhī|willow twig/春雨|chūn yǔ|spring rain/嫩芽|nèn yá|bud/解冻|jiě dòng|thaw/野花|yě huā|wildflower/包裹|bāo guǒ|parcel/树苗|shù miáo|sapling/植树|zhí shù|plant trees',
    '爱在身边/足迹|zú jì|footprints/小溪|xiǎo xī|brook/泥泞|ní nìng|muddy/温暖|wēn nuǎn|warmth/米糕|mǐ gāo|rice cake/农具|nóng jù|farm tools/弱小|ruò xiǎo|weak/保护|bǎo hù|protect',
    '中华节俗/春节|Chūn jié|Spring Festival/窗花|chuāng huā|paper cutting/汤圆|tāng yuán|rice balls/龙舟|lóng zhōu|dragon boat/月饼|yuè bǐng|mooncake/团圆|tuán yuán|reunion/饺子|jiǎo zi|dumplings/烤鸭|kǎo yā|roast duck',
    '童心入梦/彩笔|cǎi bǐ|colour pen/草坪|cǎo píng|lawn/森林|sēn lín|forest/精灵|jīng líng|elf/河岸|hé àn|riverbank/柳条|liǔ tiáo|willow branch/渡口|dù kǒu|ferry stop/树荫|shù yīn|shade',
    '动脑筋/羊圈|yáng juàn|sheep pen/修补|xiū bǔ|mend/禾苗|hé miáo|seedling/焦急|jiāo jí|anxious/杨桃|yáng táo|star fruit/角度|jiǎo dù|angle/河水|hé shuǐ|river water/深浅|shēn qiǎn|depth',
    '自然向导/雷雨|léi yǔ|thunderstorm/闪电|shǎn diàn|lightning/彩霞|cǎi xiá|rosy clouds/野外|yě wài|outdoors/方向|fāng xiàng|direction/指南针|zhǐ nán zhēn|compass/北极星|Běi jí xīng|North Star/太空|tài kōng|space',
    '动物奇遇/大象|dà xiàng|elephant/耳朵|ěr duo|ear/蜘蛛|zhī zhū|spider/围巾|wéi jīn|scarf/泥塘|ní táng|mud pond/芦苇|lú wěi|reed/毛虫|máo chóng|caterpillar/纺织|fǎng zhī|weaving',
    '远古传说/弓箭|gōng jiàn|bow and arrow/烈日|liè rì|hot sun/炎热|yán rè|hot/土地|tǔ dì|land/传说|chuán shuō|legend/洪水|hóng shuǐ|flood/疏通|shū tōng|clear a path/治水|zhì shuǐ|tame floods'
  ],
  // 三年级上册 https://www.pep.com.cn/bks/xxyw/jzjd/202510/W020251016516675066625.pdf
  [
    '多彩校园/校园|xiào yuán|campus/晨光|chén guāng|morning light/鲜艳|xiān yàn|vivid/服装|fú zhuāng|clothes/敬礼|jìng lǐ|salute/朗读|lǎng dú|read aloud/好奇|hào qí|curious/提问|tí wèn|ask',
    '金色秋天/霜叶|shuāng yè|frosty leaf/菊花|jú huā|chrysanthemum/金黄|jīn huáng|golden/水泥|shuǐ ní|cement/巴掌|bā zhang|palm/雨靴|yǔ xuē|rain boots/凉爽|liáng shuǎng|cool/五彩缤纷|wǔ cǎi bīn fēn|colourful',
    '故事猜想/老屋|lǎo wū|old house/屋檐|wū yán|eaves/暴雨|bào yǔ|rainstorm/洞口|dòng kǒu|opening/乌龟|wū guī|turtle/旅途|lǚ tú|journey/猜测|cāi cè|guess/结局|jié jú|ending',
    '童话王国/秘密|mì mì|secret/愿望|yuàn wàng|wish/烦恼|fán nǎo|worry/旅行|lǚ xíng|travel/蟋蟀|xī shuài|cricket/奶酪|nǎi lào|cheese/勇气|yǒng qì|courage/吃惊|chī jīng|surprised',
    '观察日记/搭船|dā chuán|take a boat/翠鸟|cuì niǎo|kingfisher/羽毛|yǔ máo|feather/鲜红|xiān hóng|bright red/捕鱼|bǔ yú|catch fish/草地|cǎo dì|meadow/花朵|huā duǒ|flower/合拢|hé lǒng|close up',
    '祖国山河/群岛|qún dǎo|islands/珊瑚|shān hú|coral/海滨|hǎi bīn|seaside/港口|gǎng kǒu|harbour/明珠|míng zhū|pearl/宝库|bǎo kù|treasury/富饶|fù ráo|rich/风景优美|fēng jǐng yōu měi|scenic',
    '林间乐章/微风|wēi fēng|breeze/演奏|yǎn zòu|perform/乐器|yuè qì|instrument/节拍|jié pāi|beat/轻柔|qīng róu|gentle/汇聚|huì jù|gather/朝露|zhāo lù|morning dew/鸟鸣|niǎo míng|birdsong',
    '好品质/庭院|tíng yuàn|courtyard/水缸|shuǐ gāng|water jar/救助|jiù zhù|rescue/争气|zhēng qì|do well/勤奋|qín fèn|diligent/坚持|jiān chí|persist/勇敢|yǒng gǎn|brave/争分夺秒|zhēng fēn duó miǎo|race the clock'
  ],
  // 三年级下册 https://61me.com/learn/jiaocai-yw-3b-zonglan/
  [
    '春日踏青/春江|chūn jiāng|spring river/芦芽|lú yá|reed shoot/桃花|táo huā|peach blossom/轻快|qīng kuài|brisk/翅膀|chì bǎng|wings/莲蓬|lián peng|lotus pod/花苞|huā bāo|bud/生机勃勃|shēng jī bó bó|full of life',
    '寓言智慧/农夫|nóng fū|farmer/树桩|shù zhuāng|stump/守株待兔|shǒu zhū dài tù|wait for luck/鹿角|lù jiǎo|antlers/倒影|dào yǐng|reflection/欣赏|xīn shǎng|admire/长处|cháng chù|strength/道理|dào lǐ|lesson',
    '科学发现/花钟|huā zhōng|flower clock/睡莲|shuì lián|water lily/芬芳|fēn fāng|fragrant/蜜蜂|mì fēng|bee/实验|shí yàn|experiment/辨认|biàn rèn|recognise/准确|zhǔn què|accurate/透明|tòu míng|transparent',
    '传统文化/爆竹|bào zhú|firecrackers/清明|Qīng míng|Qingming/重阳|Chóng yáng|Double Ninth/造纸|zào zhǐ|papermaking/石拱桥|shí gǒng qiáo|arch bridge/设计|shè jì|design/图案|tú àn|pattern/名扬中外|míng yáng zhōng wài|famous abroad',
    '想象之旅/胡须|hú xū|beard/丝线|sī xiàn|silk thread/树枝|shù zhī|branch/鸟巢|niǎo cháo|bird nest/形状|xíng zhuàng|shape/面包|miàn bāo|bread/香肠|xiāng cháng|sausage/异想天开|yì xiǎng tiān kāi|wild idea',
    '童年画卷/溪边|xī biān|stream bank/柳树|liǔ shù|willow/钓竿|diào gān|fishing rod/蘑菇|mó gu|mushroom/肥皂泡|féi zào pào|soap bubble/光影|guāng yǐng|light and shade/信用|xìn yòng|trust/守信|shǒu xìn|keep a promise',
    '奇妙世界/奇妙|qí miào|wonderful/海底|hǎi dǐ|seabed/光线|guāng xiàn|light/海参|hǎi shēn|sea cucumber/宁静|níng jìng|peaceful/火烧云|huǒ shāo yún|fiery clouds/霞光|xiá guāng|rosy glow/千变万化|qiān biàn wàn huà|always changing',
    '趣味故事/裁缝|cái feng|tailor/顾客|gù kè|customer/布料|bù liào|fabric/衬衫|chèn shān|shirt/急性子|jí xìng zi|impatient type/屋顶|wū dǐng|roof/漏雨|lòu yǔ|leak/枣核|zǎo hé|date stone'
  ],
  // 四年级上册 https://cbgc.scol.com.cn/news/7932885
  [
    '观潮望星/涨潮|zhǎng cháo|rising tide/堤岸|dī àn|embankment/横贯|héng guàn|span/奔腾|bēn téng|surge/人山人海|rén shān rén hǎi|huge crowd/若隐若现|ruò yǐn ruò xiàn|barely visible/繁星|fán xīng|starry sky/闪烁|shǎn shuò|twinkle',
    '探索奥秘/豆荚|dòu jiá|pea pod/豌豆|wān dòu|pea/舒适|shū shì|comfortable/蝙蝠|biān fú|bat/雷达|léi dá|radar/障碍物|zhàng ài wù|obstacle/超声波|chāo shēng bō|ultrasound/出乎意料|chū hū yì liào|unexpected',
    '细心观察/暮色|mù sè|dusk/山岭|shān lǐng|ridge/爬山虎|pá shān hǔ|Boston ivy/叶柄|yè bǐng|leaf stalk/触角|chù jiǎo|feelers/住宅|zhù zhái|dwelling/隐蔽|yǐn bì|hidden/随遇而安|suí yù ér ān|adapt easily',
    '神话天地/盘古|Pán gǔ|Pangu/巨斧|jù fǔ|huge axe/开天辟地|kāi tiān pì dì|create a world/填海|tián hǎi|reclaim land/火种|huǒ zhǒng|spark/锁链|suǒ liàn|chain/补天|bǔ tiān|mend the sky/五彩石|wǔ cǎi shí|coloured stone',
    '生活片段/麻雀|má què|sparrow/猎狗|liè gǒu|hound/巢穴|cháo xué|nest/掩护|yǎn hù|shield/悬崖|xuán yá|cliff/攀登|pān dēng|climb/石阶|shí jiē|stone steps/奋力|fèn lì|with effort',
    '文化遗产/长城|Cháng chéng|Great Wall/城墙|chéng qiáng|city wall/烽火台|fēng huǒ tái|beacon tower/颐和园|Yí hé yuán|Summer Palace/长廊|cháng láng|corridor/雕刻|diāo kè|carve/兵马俑|bīng mǎ yǒng|Terracotta Army/栩栩如生|xǔ xǔ rú shēng|lifelike',
    '成长舞台/排练|pái liàn|rehearse/角色|jué sè|role/舞台|wǔ tái|stage/观众|guān zhòng|audience/陀螺|tuó luó|spinning top/旋转|xuán zhuǎn|spin/安慰|ān wèi|comfort/垂头丧气|chuí tóu sàng qì|downhearted',
    '少年立志/志向|zhì xiàng|ambition/崛起|jué qǐ|rise/胸怀|xiōng huái|vision/追寻|zhuī xún|seek/边塞|biān sài|frontier/将士|jiàng shì|troops/报国|bào guó|serve China/远大理想|yuǎn dà lǐ xiǎng|high ideals'
  ],
  // 四年级下册 https://time.dzskb.com/tbb54xxywsix.html
  [
    '乡村风光/篱笆|lí ba|fence/稀疏|xī shū|sparse/茅屋|máo wū|cottage/瓜架|guā jià|vine frame/炊烟|chuī yān|cooking smoke/天窗|tiān chuāng|skylight/田园|tián yuán|countryside/鸟语花香|niǎo yǔ huā xiāng|spring beauty',
    '科技之窗/琥珀|hǔ pò|amber/松脂|sōng zhī|pine resin/化石|huà shí|fossil/恐龙|kǒng lóng|dinosaur/演化|yǎn huà|evolve/纳米|nà mǐ|nanometre/航天|háng tiān|spaceflight/腾空而起|téng kōng ér qǐ|soar',
    '诗歌花园/诗集|shī jí|poetry book/韵律|yùn lǜ|rhythm/藤萝|téng luó|wisteria/墨绿|mò lǜ|dark green/白桦|bái huà|birch/银霜|yín shuāng|silvery frost/朦胧|méng lóng|hazy/漫步|màn bù|stroll',
    '动物朋友/尽职|jìn zhí|dutiful/淘气|táo qì|playful/屏息凝视|bǐng xī níng shì|watch intently/警戒|jǐng jiè|keep watch/孵化|fū huà|hatch/高傲|gāo ào|proud/步调|bù diào|pace/从容不迫|cóng róng bù pò|unhurried',
    '山海游记/日出|rì chū|sunrise/地平线|dì píng xiàn|horizon/灿烂|càn làn|brilliant/镶嵌|xiāng qiàn|inlay/洞穴|dòng xué|cave/石笋|shí sǔn|stalagmite/钟乳石|zhōng rǔ shí|stalactite/蜿蜒|wān yán|winding',
    '成长足迹/芦苇丛|lú wěi cóng|reed bed/游泳|yóu yǒng|swim/机智|jī zhì|quick wit/独立|dú lì|independent/倔强|jué jiàng|stubborn/芦花|lú huā|reed flower/编织|biān zhī|weave/自强不息|zì qiáng bù xī|keep improving',
    '光辉榜样/芙蓉|fú róng|hibiscus/冰心|bīng xīn|pure heart/清气|qīng qì|pure air/勤学|qín xué|study hard/坚毅|jiān yì|steadfast/英勇|yīng yǒng|heroic/舍己为人|shě jǐ wèi rén|selfless/临危不惧|lín wēi bù jù|fearless',
    '奇幻花园/巨人|jù rén|giant/围墙|wéi qiáng|outer wall/花园|huā yuán|garden/允许|yǔn xǔ|allow/呼啸|hū xiào|howl/公主|gōng zhǔ|princess/宫殿|gōng diàn|palace/奇思妙想|qí sī miào xiǎng|creative idea'
  ],
  // 五年级上册 https://cbgc.scol.com.cn/news/7932878
  [
    '心爱之物/桂花|guì huā|osmanthus/馥郁|fù yù|fragrant/糕饼|gāo bǐng|pastry/落花生|luò huā shēng|peanut/朴实|pǔ shí|plain/珍珠鸟|zhēn zhū niǎo|zebra finch/信赖|xìn lài|trust/不动声色|bù dòng shēng sè|keep calm',
    '机智勇敢/地道战|dì dào zhàn|tunnel war/防御|fáng yù|defence/完璧归赵|wán bì guī zhào|return intact/负荆请罪|fù jīng qǐng zuì|seek pardon/猎豹|liè bào|cheetah/俯冲|fǔ chōng|dive/船舱|chuán cāng|cabin/井然有序|jǐng rán yǒu xù|orderly',
    '民间传说/猎人|liè rén|hunter/酬谢|chóu xiè|reward/叮嘱|dīng zhǔ|remind/灾难|zāi nàn|disaster/牛郎|Niú láng|Cowherd/织女|Zhī nǚ|Weaver Girl/鹊桥|què qiáo|magpie bridge/相依为命|xiāng yī wéi mìng|interdependent',
    '家国情怀/九州|Jiǔ zhōu|China/抖擞|dǒu sǒu|rouse/潜龙|qián lóng|hidden dragon/文物|wén wù|relics/金碧辉煌|jīn bì huī huáng|resplendent/毁灭|huǐ miè|destruction/蓄须|xù xū|grow a beard/气节|qì jié|integrity',
    '说明事物/太阳系|tài yáng xì|solar system/距离|jù lí|distance/温度|wēn dù|temperature/光照|guāng zhào|sunlight/金字塔|jīn zì tǎ|pyramid/重量|zhòng liàng|weight/排列|pái liè|arrange/举例说明|jǔ lì shuō míng|give examples',
    '亲情书信/慈爱|cí ài|loving care/忙碌|máng lù|busy/缝纫机|féng rèn jī|sewing machine/启迪|qǐ dí|inspire/教诲|jiào huì|guidance/航天员|háng tiān yuán|astronaut/嘱托|zhǔ tuō|entrust/情真意切|qíng zhēn yì qiè|heartfelt',
    '四时之美/春色|chūn sè|spring scenery/细雨|xì yǔ|drizzle/雪景|xuě jǐng|snow scene/银装素裹|yín zhuāng sù guǒ|clad in snow/白鹭|bái lù|egret/身段|shēn duàn|figure/适宜|shì yí|suitable/黄昏|huáng hūn|dusk',
    '读书为乐/诵读|sòng dú|recite/默读|mò dú|read silently/浏览|liú lǎn|browse/品味|pǐn wèi|savour/书籍|shū jí|books/陪伴|péi bàn|company/津津有味|jīn jīn yǒu wèi|with relish/学而不厌|xué ér bù yàn|eager to learn'
  ],
  // 五年级下册 https://www.dzskb.com/tbb54xxywwx.html
  [
    '童年往事/稚子|zhì zǐ|child/牧童|mù tóng|herder boy/瓜田|guā tián|melon field/银圈|yín quān|silver ring/祖父|zǔ fù|grandfather/倭瓜|wō guā|squash/眷恋|juàn liàn|yearn for/乐此不疲|lè cǐ bù pí|never tire of',
    '古典名著/谋略|móu lüè|strategy/弓弩|gōng nǔ|crossbow/神机妙算|shén jī miào suàn|wise planning/山冈|shān gāng|hill/踉跄|liàng qiàng|stagger/水帘洞|Shuǐ lián dòng|Waterfall Cave/石猴|shí hóu|stone monkey/手舞足蹈|shǒu wǔ zú dǎo|dance for joy',
    '赤子之心/从军|cóng jūn|join the army/边关|biān guān|border pass/忠骨|zhōng gǔ|heroic remains/慰问|wèi wèn|show concern/诊所|zhěn suǒ|clinic/镇定|zhèn dìng|calm/肃然起敬|sù rán qǐ jìng|feel deep awe/清贫|qīng pín|simple living',
    '人物速写/摔跤|shuāi jiāo|wrestle/手腕|shǒu wàn|wrist/脚步|jiǎo bù|footsteps/挺拔|tǐng bá|upright/神态|shén tài|expression/粉刷|fěn shuā|paint/天衣无缝|tiān yī wú fèng|flawless/半信半疑|bàn xìn bàn yí|doubtful',
    '思维火花/长矛|cháng máo|spear/盾牌|dùn pái|shield/自相矛盾|zì xiāng máo dùn|contradictory/对策|duì cè|counterplan/胸有成竹|xiōng yǒu chéng zhú|confident/桅杆|wéi gān|mast/甲板|jiǎ bǎn|deck/转危为安|zhuǎn wēi wéi ān|out of danger',
    '异域风情/威尼斯|Wēi ní sī|Venice/小艇|xiǎo tǐng|boat/纵横交错|zòng héng jiāo cuò|crisscrossed/操纵|cāo zòng|steer/牧场|mù chǎng|pasture/骏马|jùn mǎ|fine horse/悠然自得|yōu rán zì dé|at ease/夕照|xī zhào|sunset glow',
    '语言妙趣/问答|wèn dá|quiz/机敏|jī mǐn|quick witted/风趣|fēng qù|witty/拇指|mǔ zhǐ|thumb/食指|shí zhǐ|index finger/养尊处优|yǎng zūn chǔ yōu|live in luxury/天赋|tiān fù|talent/情不自禁|qíng bù zì jīn|cannot help it',
    '毕业纪念/同窗|tóng chuāng|classmate/恩师|ēn shī|dear teacher/纪念册|jì niàn cè|memory book/回忆|huí yì|memories/演讲稿|yǎn jiǎng gǎo|speech draft/依依惜别|yī yī xī bié|fond farewell/感激|gǎn jī|gratitude/前程似锦|qián chéng sì jǐn|bright future'
  ]
].map(term => term.map(line => {
  const [name, ...items] = line.split('/');
  const words = items.map(item => {
    const [zh, py, en] = item.split('|');
    return {zh, py, en};
  });
  return {name, words};
})));
