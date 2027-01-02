---
slug: iot-soil-monitor-projects
title: Projekty
description: "Projekty k lekci L109: měření vlhkosti půdy z Hackster.io se stavebnicí TOWER, s Arduinem či ESP32 nebo přes LoRaWAN a hledání nápadů metodou Ideation."
title_meta: "Projekty (L109: IoT monitor půdy)"
---
import Image from '@theme/IdealImage';
import React from 'react';

**Časová dotace**: 10 min.

Studenti zkoušejí další projekty k tématu lekce nebo hledají nápady metodou Ideation.

## Další projekty s tématem lekce k vyzkoušení

### Platforma Hackster.io

<a
  href="https://www.hackster.io/jakub-smejkal/measure-soil-moisture-with-hardwario-iot-kit-9ae766"
  target="_blank"
  rel="noopener noreferrer"
  style={{
    textDecoration: 'none',
    color: 'inherit'
  }}
>
  <div
    style={{
      border: '1px solid #eee',
      borderRadius: '8px',
      padding: '12px',
      marginBottom: '10px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      transition: 'color 0.3s',
      cursor: 'pointer'
    }}
    onMouseEnter={e => {
      e.currentTarget.style.color = 'rgb(227, 3, 39)';
    }}
    onMouseLeave={e => {
      e.currentTarget.style.color = 'inherit';
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center' }}>
      <Image img={require('./stem-soil-sensor.avif')} alt="Senzor půdní vlhkosti v květináči s kvetoucí rostlinou"
      style={{ width: '40px', height: '40px', flexShrink: 0, marginRight: '12px', objectFit: 'cover' }}
      />
      <div>
        <strong>Measure Soil Moisture with HARDWARIO IoT Kit</strong>
        <br />
        <small>Hackster.io</small>
      </div>
    </div>
    <div style={{ fontSize: '1.5em' }}>›</div>
  </div>
</a>


<a
  href="https://www.hackster.io/hubmartin/soil-sensor-with-arduino-esp8266-esp32-2bc942"
  target="_blank"
  rel="noopener noreferrer"
  style={{
    textDecoration: 'none',
    color: 'inherit'
  }}
>
  <div
    style={{
      border: '1px solid #eee',
      borderRadius: '8px',
      padding: '12px',
      marginBottom: '10px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      transition: 'color 0.3s',
      cursor: 'pointer'
    }}
    onMouseEnter={e => {
      e.currentTarget.style.color = 'rgb(227, 3, 39)';
    }}
    onMouseLeave={e => {
      e.currentTarget.style.color = 'inherit';
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center' }}>
      <Image img={require('./stem-soil-sensor-arduino.avif')} alt="Půdní senzor v květináči vedle desek ESP32, Arduino Uno a ESP8266"
      style={{ width: '40px', height: '40px', flexShrink: 0, marginRight: '12px', objectFit: 'cover' }}
      />
      <div>
        <strong>Soil Sensor with Arduino / ESP8266 / ESP32</strong>
        <br />
        <small>Hackster.io</small>
      </div>
    </div>
    <div style={{ fontSize: '1.5em' }}>›</div>
  </div>
</a>

<a
  href="https://www.hackster.io/vladimirm/soil-humidity-monitoring-using-lorawan-and-hardwario-d0ddbb"
  target="_blank"
  rel="noopener noreferrer"
  style={{
    textDecoration: 'none',
    color: 'inherit'
  }}
>
  <div
    style={{
      border: '1px solid #eee',
      borderRadius: '8px',
      padding: '12px',
      marginBottom: '10px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      transition: 'color 0.3s',
      cursor: 'pointer'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.color = 'rgb(227, 3, 39)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.color = 'inherit';
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center' }}>
      <Image img={require('./stem-soil-humidity-monitoring.avif')} alt="Sonda půdního senzoru zapíchnutá v záhonu mezi afrikány"
      style={{ width: '40px', height: '40px', flexShrink: 0, marginRight: '12px', borderRadius: '8px', objectFit: 'cover' }}
      />
      <div>
        <strong>Soil humidity monitoring using LoRaWAN and HARDWARIO</strong>
        <br />
        <small>Hackster.io</small>
      </div>
    </div>
    <div style={{ fontSize: '1.5em' }}>›</div>
  </div>
</a>

### Ideation

Studenti navrhují reálné využití znalostí, které získali z teoretického výkladu a experimentů. Nápady zapisují do grafu, kde osa x udává odhadovanou náročnost (náklady) projektu a osa y dopad zavedení řešení.

<div class="container">
  <div class="row">
    <Image img={require('./stem-ideation.gif')} alt="Matice nápadů: dopad řešení proti náročnosti realizace, se čtyřmi očíslovanými nápady v kvadrantech"/>
  </div>
</div>
