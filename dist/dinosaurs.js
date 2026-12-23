'use strict';

// Bonus time uses the same frame clock as the lanes, so pausing stops every phase.
class DinoRun {
  static forStreak(streak,age,words){
    if(streak<=0 || streak%3!==0) return null;
    const pick=list=>list[Math.floor(Math.random()*list.length)];
    return new DinoRun(pick(GardenProgress.dinosaurs),pick(words),age);
  }
  constructor(species,word,age){
    this.species=species;
    this.word=word;
    this.seconds=[15,12,10][age];
    this.waitAtLine=age===0;
    this.progress=1;
    this.phase='ready';
    this.delay=.9; // Let the last star and sun finish their flight.
    this.misses=0;
  }
  get active(){
    return this.phase==='running' || this.phase==='waiting';
  }
  deferRoar(){
    if(this.phase==='running') this.delay=3.2;
  }
  answer(word){
    if(!this.active) return;
    if(word!==this.word){
      this.misses++;
      return 'retry';
    }
    this.phase='won';
    this.delay=1.85;
    return 'win';
  }
  advance(dt){
    if(this.phase==='waiting'||this.phase==='done') return;
    this.delay-=dt;
    if(this.phase==='running'){
      this.progress=Math.max(0,this.progress-dt/this.seconds);
      if(!this.progress){
        this.phase=this.waitAtLine?'waiting':'missed';
        this.delay=1.3;
        return this.phase;
      }
      if(this.delay<=0){
        this.deferRoar();
        return 'roar';
      }
    }else if(this.delay<=0){
      this.phase=this.phase==='ready'?'running':'done';
      this.deferRoar();
      return this.phase;
    }
  }
}
