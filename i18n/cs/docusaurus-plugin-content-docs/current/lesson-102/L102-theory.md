---
slug: hardwario-tower-iot-kit-theory
title: Teorie
description: "Teorie k lekci L102: moduly stavebnice TOWER se systémem Plug&Make, komunikace sub-GHz, LoRaWAN, Sigfox či NB-IoT a stránky aplikace TOWER Playground."
title_meta: "Teorie (L102: IoT stavebnice TOWER)"
---
import Image from '@theme/IdealImage';

**Časová dotace**: 10 min.

## Popis stavebnice TOWER

**HARDWARIO TOWER** je stavebnice elektronických modulů pro projekty internetu věcí (IoT), Průmyslu 4.0 a domácí automatizace. 

### Hlavní výhody stavebnice TOWER

* Systém Plug&Make, díky kterému se moduly skládají bez pájení a drátování ([videonávod](https://www.youtube.com/watch?v=OCPPKXzCBg0))
* Bezdrátové řešení s velmi nízkou spotřebou energie, díky čemuž je instalace snadná a jednotky vydrží běžet z baterií i několik let
* Otevřený (open-source) přístup, který umožňuje integraci s dalšími platformami: [GitHub](https://github.com/hardwario)
* Vzorový firmware k okamžitému použití: [GitHub](https://github.com/hardwario/tower)
* Široká nabídka modelů krabiček pro 3D tisk, včetně služby 3D tisku ([e-shop](https://www.hardwario.store/cs/accessories/enclosures))
* Podrobné návody a technická podpora, které pomáhají zákazníkům při práci se stavebnicí ([dokumentace](https://docs.hardwario.com/tower/))

### Komunikační možnosti

* Bezdrátově v pásmu sub-GHz (868 MHz v Evropě a 915 MHz v USA)
* Bezdrátově sítí Sigfox
* Bezdrátově sítí LoRaWAN
* Bezdrátově sítí NB-IoT
* Bezdrátově technologií IQRF
* Drátově přes RS-485

<div class="container">
  <div class="row">
    <Image img={require('./tower-communication.avif')} alt="Schéma komunikace stavebnice TOWER: cesty sub-GHz, LoRaWAN, Sigfox, NB-IoT a Ethernet do cloudu a aplikací"/>
  </div>
</div>

## Popis aplikace TOWER Playground

**TOWER Playground** je aplikace pro nahrávání firmwaru, párování sestav a programování funkcí IoT stavebnice HARDWARIO TOWER. Je dostupná pro počítače s operačními systémy Windows, Linux a Apple macOS.

V aplikaci **TOWER Playground** můžete:

* připojit svou krabičku (IoT sestavu) k počítači,
* upravovat a nastavovat funkce své sestavy,
* nahrávat do sestavy firmware (pokud nevíte, co to je, podívejte se [sem](https://docs.hardwario.com/cs/tower/tower-playground/devices/)),
* nebo v přehledných grafech a vizualizacích sledovat, co sestava dělá.

<div class="container">
  <div class="row">
    <Image img={require('./tower-playground.webp')} alt="Přehled v aplikaci TOWER Playground s kartami několika sestav: termostat, relé s LED páskem, detektor pohybu a tlačítko"/>
  </div>
</div>

### Stránky aplikace TOWER Playground

1. Na stránce **Přehled** uvidíte aktivitu své krabičky v přehledných barevných grafech. Každá spárovaná sestava tu má svou kartu. Chcete sledovat, jak v učebně klesala a stoupala teplota? Žádný problém. Jak se s grafy pracuje, popisuje [návod](https://docs.hardwario.com/cs/tower/tower-playground/dashboard/), který jsme pro vás připravili.
2. **Uzly** jsou ze všech stránek nejdůležitější. Spárujete na nich sestavu s USB donglem (Radio Dongle), a tím i s počítačem, pojmenujete ji a nastavíte, a pak už můžete vesele tvořit. Každé spárované sestavě říká aplikace uzel.
3. Na stránce **Pravidla** v jednoduchém formuláři určíte, co se má stát samo, třeba že se po stisku tlačítka rozsvítí světlo.
4. **Flows** je stránka, kde jednoduchým přetahováním takzvaných bloků určíte, jak se má sestava chovat v různých situacích, třeba když stisknete tlačítko nebo se změní okolní teplota. Toto jednoduché programování běží v prostředí Node-RED, o kterém se víc dozvíte [tady](https://docs.hardwario.com/cs/tower/tower-playground/flows/). Můžete si v něm vytvořit i vlastní dashboard.
5. **Historie** uchovává všechny naměřené hodnoty a události, porovná sestavy mezi sebou a data vyexportuje pro tabulkový procesor.
6. Na stránce **Zprávy** uvidíte každou hodnotu, kterou sestava zaznamená, ať už jde o stisk tlačítka, změnu polohy, nebo naměřenou teplotu. Můžete tu poslat i vlastní zprávu.
7. Na stránce **Zařízení** na pár kliknutí nahrajete do Radio Dongle a do modulu Core Module firmware, tedy program, který zařízení řídí. Víc o firmwaru se dozvíte [tady](https://docs.hardwario.com/cs/tower/tower-playground/devices/).
8. **Konzole** ukazuje, co o své práci hlásí deska připojená kabelem USB. Využijete ji hlavně při psaní vlastního firmwaru.
9. Na stránce **Propojení** zjistíte, jak ke svým sestavám připojit další programy.
10. A nakonec tu máme **Nastavení** a **Příručku**.

Bridge Module, který připojuje moduly a tagy k počítači kabelem USB, má vlastní aplikaci: [TOWER Bridge](https://docs.hardwario.com/cs/tower/tower-bridge/).
