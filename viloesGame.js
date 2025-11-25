class Viloes{
   status=true;
   life=10;// basico aumenta com o nivel do level 
   velocidade=3;
   atack=2
   def=3

   constructor(tipo,nivel){
           this.tipo=tipo;
           this.nivel=nivel;
   }

      pontosLife(){ 
             if(this.life > 0){
                   this.status=true; 
                 }else if(this.life<=0){
                       this.status=false;
                  }
            return ;
                }

    constroiVilao(){
            this.pontosLife()
            let vida;
            this.status?vida="vivo":vida="morto";
            console.log(`...tipo: ${this.tipo}\n...nivel: ${this.nivel}\n...life: ${this.life}\n...velocidade: ${this.velocidade}\n...atack: ${this.atack}\n...def: ${this.def}\n...status: ${this.status}\n...vida: ${vida}`)
   }
}

class Mostros extends Viloes{
    
    constructor(tipo,nivel,atackSpecial){
          super(tipo,nivel);
               this.a_Special=atackSpecial;
    }
      novoLife(){
         this.life+=this.life/3
      }
     ata_normal(){
         return this.atack +=(this.nivel/3)
      }
         novaVelocidade(){
            if(this.nivel>=2 && this.nivel<6 && this.velocidade<=10){
                 this.velocidade+=3
            }else 
                if(this.nivel>=6 && this.nivel<10 && this.velocidade<=10){
                    this.velocidade+=2
            }else if(this.nivel>10 && this.velocidade<=10){
                 this.velocidade+=1;
            }
       }

       novaDef(){
            return this.def+=(this.nivel/3)
        }

        atk_special(){
            return this.a_Special+=this.atack
        }


     imprimiNew_monster(){
        this.novoLife()
        this.ata_normal()
        this.novaVelocidade()
        this.novaDef()
        this.atk_special()
        this.constroiVilao()

        console.log(`...ataque especial: ${this.a_Special}`)
     }
}

  ///subi class nivel especial 

class MostrosSuperiot extends Mostros{
    
    constructor(tipo,nivel,atackSpecial){
          super(tipo,nivel,atackSpecial);
            
    }
    nivel_maximo(nivel){
        if(nivel>=11){
                const tipos={
                    fogo:'lava',
                    agua:'gelo',
                    vento:'tornado',
                    terra:'areia',
                    raio:'supremoTempestade'
                            }

    if(tipos[this.tipo]){
        this.newAtack=12
        this.atack=10
        this.a_Special=15
        this.def=10
        this.velocidade=11
        this.life=20
        this.tipo=tipos[this.tipo]
}
}   
    }

    imprimiNew_monsterSu(){
        this.nivel_maximo(this.nivel)
        this.imprimiNew_monster()
       console.log(`...novo ataque: ${this.newAtack}\n`)

    }
}
                    //tipo ....nivel....  especial 
const v1 = new Viloes("normal", 1, 3)
const v2 = new Viloes("normal", 3, 3)
const v3 = new Mostros("fogo", 4, 5)
const v4 = new Mostros("agua", 6, 4)
const v5 = new Mostros("terra", 7, 6)
const v6 = new MostrosSuperiot("terra",11, 6)
const v7 = new MostrosSuperiot("vento",11, 6)


v1.life
console.log(v1.constroiVilao())
v2.life=0
console.log(v2.constroiVilao())
console.log(v3.imprimiNew_monster())
v4.life=0;
console.log(v4.imprimiNew_monster())
v5.life=5;
console.log(v5.imprimiNew_monster())
console.log(v6.imprimiNew_monsterSu())
console.log(v7.imprimiNew_monsterSu())





