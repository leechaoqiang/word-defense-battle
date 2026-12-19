'use strict';
// Each group is a level. The same word pairs work in both reading modes.
const courses = [
[
['大自然','日|rì|sun 月|yuè|moon 山|shān|mountain 水|shuǐ|water 火|huǒ|fire 云|yún|cloud 雨|yǔ|rain 风|fēng|wind'],
['动物园','猫|māo|cat 狗|gǒu|dog 牛|niú|cow 羊|yáng|sheep 鸟|niǎo|bird 鱼|yú|fish 马|mǎ|horse 鸭|yā|duck'],
['数一数','一|yī|one 二|èr|two 三|sān|three 四|sì|four 五|wǔ|five 六|liù|six 七|qī|seven 八|bā|eight'],
['小花园','花|huā|flower 草|cǎo|grass 树|shù|tree 叶|yè|leaf 土|tǔ|soil 石|shí|stone 虫|chóng|bug 竹|zhú|bamboo'],
['我的家','门|mén|door 窗|chuāng|window 床|chuáng|bed 灯|dēng|lamp 书|shū|book 车|chē|car 球|qiú|ball 包|bāo|bag'],
['动一动','手|shǒu|hand 脚|jiǎo|foot 头|tóu|head 嘴|zuǐ|mouth 跑|pǎo|run 跳|tiào|jump 笑|xiào|smile 走|zǒu|walk']
],
[
['看天空','星星|xīng·xing|star 太阳|tài·yáng|sun 月亮|yuè·liang|moon 天空|tiān·kōng|sky 云朵|yún·duǒ|cloud 彩虹|cǎi·hóng|rainbow 雪花|xuě·huā|snowflake 雨滴|yǔ·dī|raindrop'],
['水果屋','苹果|píng·guǒ|apple 香蕉|xiāng·jiāo|banana 桃子|táo·zi|peach 西瓜|xī·guā|watermelon 葡萄|pú·tao|grape 橙子|chéng·zi|orange 梨子|lí·zi|pear 芒果|máng·guǒ|mango'],
['好朋友','小猫|xiǎo·māo|kitten 小狗|xiǎo·gǒu|puppy 兔子|tù·zi|rabbit 老虎|lǎo·hǔ|tiger 大象|dà·xiàng|elephant 猴子|hóu·zi|monkey 狮子|shī·zi|lion 熊猫|xióng·māo|panda'],
['去上学','老师|lǎo·shī|teacher 学校|xué·xiào|school 铅笔|qiān·bǐ|pencil 书包|shū·bāo|schoolbag 课桌|kè·zhuō|desk 橡皮|xiàng·pí|eraser 尺子|chǐ·zi|ruler 椅子|yǐ·zi|chair'],
['早餐店','牛奶|niú·nǎi|milk 面包|miàn·bāo|bread 鸡蛋|jī·dàn|egg 米饭|mǐ·fàn|rice 面条|miàn·tiáo|noodles 果汁|guǒ·zhī|juice 蛋糕|dàn·gāo|cake 蜂蜜|fēng·mì|honey'],
['调色盘','红色|hóng·sè|red 蓝色|lán·sè|blue 绿色|lǜ·sè|green 黄色|huáng·sè|yellow 紫色|zǐ·sè|purple 黑色|hēi·sè|black 白色|bái·sè|white 粉色|fěn·sè|pink']
],
[
['奇妙自然','森林|sēn·lín|forest 海洋|hǎi·yáng|ocean 河流|hé·liú|river 瀑布|pù·bù|waterfall 沙漠|shā·mò|desert 岛屿|dǎo·yǔ|island 山谷|shān·gǔ|valley 草原|cǎo·yuán|grassland'],
['天气日记','阳光|yáng·guāng|sunshine 闪电|shǎn·diàn|lightning 雷声|léi·shēng|thunder 暴风雨|bào·fēng·yǔ|storm 雾|wù|fog 凉爽|liáng·shuǎng|cool 温暖|wēn·nuǎn|warm 天气|tiān·qì|weather'],
['环游世界','飞机|fēi·jī|airplane 火车|huǒ·chē|train 地铁|dì·tiě|subway 自行车|zì·xíng·chē|bicycle 轮船|lún·chuán|ship 地图|dì·tú|map 桥梁|qiáo·liáng|bridge 机场|jī·chǎng|airport'],
['校园生活','图书馆|tú·shū·guǎn|library 操场|cāo·chǎng|playground 教室|jiào·shì|classroom 科学|kē·xué|science 音乐|yīn·yuè|music 数学|shù·xué|math 故事|gù·shi|story 作业|zuò·yè|homework'],
['海底探险','海豚|hǎi·tún|dolphin 鲨鱼|shā·yú|shark 章鱼|zhāng·yú|octopus 鲸鱼|jīng·yú|whale 螃蟹|páng·xiè|crab 珊瑚|shān·hú|coral 海星|hǎi·xīng|starfish 贝壳|bèi·ké|shell'],
['太空旅行','地球|dì·qiú|Earth 行星|xíng·xīng|planet 火箭|huǒ·jiàn|rocket 宇航员|yǔ·háng·yuán|astronaut 太空|tài·kōng|space 卫星|wèi·xīng|satellite 宇宙|yǔ·zhòu|universe 彗星|huì·xīng|comet']
]
].map(levels => levels.map(([name, line]) => ({
  name, words: line.split(' ').map(item => {
    const [zh, py, en] = item.split('|');
    return {zh, py:py.replaceAll('·', ' '), en:en.replaceAll('_', ' ')};
  })
})));
