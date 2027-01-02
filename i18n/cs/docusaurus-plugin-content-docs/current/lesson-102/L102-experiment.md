---
slug: hardwario-tower-iot-kit-experiment
title: Experiment
description: "Experiment k lekci L102: týmy postaví vzorové sestavy TOWER a v aplikaci TOWER Playground vytvoří flow, který zobrazí jejich váhu poslanou přes MQTT."
title_meta: "Experiment (L102: IoT stavebnice TOWER)"
---
import Image from '@theme/IdealImage';

**Časová dotace**: 10 min. 

## Experiment 1: Stavíme si sestavy TOWER {#experiment-1---stavíme-si-sestavy-tower}

**Časová dotace**: 5 min. 

### Popis experimentu

Několik týmů studentů postaví ze stavebnice HARDWARIO vzorové sestavy. Jejich přehled najdete v [e-shopu](https://www.hardwario.store/cs/tower).

## Experiment 2: Tvoříme flow v aplikaci TOWER Playground {#experiment-2---tvoříme-flow-v-aplikaci-playground}

**Časová dotace**: 5 min. 

### Popis experimentu

V aplikaci TOWER Playground vytvoříme vzorový flow, který zobrazí váhu studentů.

#### Postup experimentu

1. Otevřete TOWER Playground a počkejte, až bude v nabídce **Brána je online** (viz [Před lekcí](L102-introduction.md#before-the-lesson))
2. Otevřete **Flows**, tlačítkem **+** nad editorem přidejte novou záložku a vytvořte na ní nový flow:

    a. vložte blok **mqtt in** (dvojklikem ho otevřete, v poli **Server** vyberte **TOWER Playground**, do pole **Topic** vyplňte cesko/mesto/jmeno/vaha a potvrďte **Done**)

    b. vložte blok **text** ze sekce dashboard (dvojklikem ho otevřete, v poli **Group** vyberte **[Moje uzly] První kroky**, **Label** změňte na váha a potvrďte **Done**)
    
    c. propojte oba bloky spojnicí

    d. klikněte na **Deploy**
3. Otevřete **Zprávy** a klikněte na **Nová zpráva**
4. Pošlete zprávu se svým topicem a obsahem, kterým je vaše váha v kg: vyplňte pole **Topic** a **Obsah** a klikněte na **Publikovat**
5. Vraťte se na **Flows** a nad editorem se přepněte na **Dashboard**, kde uvidíte svou váhu

<div class="container">
  <div class="row">
    <Image img={require('./weight-flow.webp')} alt="Úprava bloku mqtt in ve Flows: server TOWER Playground a topic váhy, spojnice vede k bloku text"/>
  </div>
</div>

<div class="container">
  <div class="row">
    <Image img={require('./weight-message.webp')} alt="Stránka Zprávy v aplikaci TOWER Playground s formulářem pro publikování váhy a publikovaná zpráva v seznamu"/>
  </div>
</div>
