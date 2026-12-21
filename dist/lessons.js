'use strict';
// 0–2 are the original age groups. School tracks follow in semester order.
// These indices also identify saved stars and scores. Append new terms at the end.
const lessons = (() => {
  const english=[...shEnglish,...shEnglish23,...shEnglish45];
  const grades=['一','二','三','四','五'].map(n=>'上海'+n+'年级');
  const tracks=courses.map((levels,i)=>({
    title:['3–5 岁','6–7 岁','8–10 岁'][i], difficulty:i, zh:levels, en:levels
  }));
  grades.forEach((title,grade)=>{
    ['上册','下册'].forEach((term,part)=>{
      const i=grade*2+part;
      tracks.push({
        title:title+term, grade:grade+1, term:part, difficulty:grade<3?1:2,
        zh:shChinese[i], en:english[i]
      });
    });
  });
  return {tracks,grades};
})();
