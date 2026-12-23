'use strict';

// Each recording has four six-second lines after a three-second introduction.
const restPoems=[
  ['chun-xiao','春晓','孟浩然','春眠不觉晓，处处闻啼鸟。夜来风雨声，花落知多少？'],
  ['jing-ye-si','静夜思','李白','床前明月光，疑是地上霜。举头望明月，低头思故乡。'],
  ['guan-que-lou','登鹳雀楼','王之涣','白日依山尽，黄河入海流。欲穷千里目，更上一层楼。'],
  ['jiang-xue','江雪','柳宗元','千山鸟飞绝，万径人踪灭。孤舟蓑笠翁，独钓寒江雪。'],
  ['zhu-li-guan','竹里馆','王维','独坐幽篁里，弹琴复长啸。深林人不知，明月来相照。'],
  ['xiang-si','相思','王维','红豆生南国，春来发几枝？愿君多采撷，此物最相思。'],
  ['jian-de-jiang','宿建德江','孟浩然','移舟泊烟渚，日暮客愁新。野旷天低树，江清月近人。'],
  ['xun-yin-zhe','寻隐者不遇','贾岛','松下问童子，言师采药去。只在此山中，云深不知处。'],
  ['le-you-yuan','登乐游原','李商隐','向晚意不适，驱车登古原。夕阳无限好，只是近黄昏。'],
  ['lu-zhai','鹿柴','王维','空山不见人，但闻人语响。返景入深林，复照青苔上。']
].map(([id,title,author,text])=>({id,title,author,lines:text.match(/.{6}/gu)}));
