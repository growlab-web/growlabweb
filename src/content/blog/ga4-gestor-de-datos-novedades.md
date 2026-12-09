---
title: 'Gestor de Datos de GA4 y otras novedades de Google Analytics: qué revisar en tu cuenta'
slug: ga4-gestor-de-datos-novedades
description: 'GA4 estrena el Gestor de Datos (beta), sugerencias de conversiones y nuevos diagnósticos. Qué hace cada novedad y qué revisar para no contar ventas dos veces.'
date: 2026-12-09
category: tracking-analitica
cover: /images/blog/categorias/tracking-analitica.jpg
coverAlt: 'Portada del blog de GrowLab sobre tracking y analítica'
author: GrowLab
tags: [GA4, Google Analytics, Gestor de Datos, Google Ads, medición]
---

Entre noviembre y diciembre de 2026, Google Analytics 4 sumó varias novedades que cambian la forma de administrar los datos de tu web: un panel nuevo para ver todas tus conexiones, sugerencias automáticas para crear conversiones de Google Ads, alertas cuando los datos de tus clientes llegan mal y una etiqueta nueva en los informes de adquisición.

Ninguna obliga a rehacer tu medición, pero varias pueden mover tus números o duplicar conversiones si no sabes qué está pasando. Te contamos qué hace cada una y qué revisar.

## Gestor de Datos: todas tus conexiones en un solo lugar

El **6 de noviembre de 2026** Google lanzó el **Gestor de Datos en Google Analytics** (Data Manager), en **beta abierta**. Lo encuentras en **Administrar**, en el menú de la izquierda, debajo de «Mis preferencias». Google lo describe como un centro unificado para conectar y controlar **vínculos con otros productos, flujos de datos y datos propios** (first-party), además de atender alertas de diagnóstico y vigilar el estado de cada conexión.

Lo más útil para una pyme es el **mapa de conexiones de datos**: un diagrama que muestra de dónde vienen tus datos (etiquetas, SDK de apps, importaciones), cómo pasan por la propiedad y a dónde se exportan. Si una fuente tiene problemas, aparece en rojo y la ficha del error incluye un botón para **corregirlo**.

### Lo que debes saber antes de usarlo

- **Es beta y puede cambiar.** Google lo indica en su ayuda; tampoco aparece todavía en todas las cuentas.
- **No funciona en subpropiedades ni en propiedades de agregación** (roll-up).
- **Los datos fluyen en un solo sentido**: lo que configures en el Gestor de Datos de Analytics pasa a tus cuentas vinculadas de Google Ads, pero no al revés.
- **Riesgo de doble conteo**: Google advierte que no actives el mismo flujo de datos a la vez en el Gestor de Datos de Analytics y en Google Ads, porque **las conversiones pueden registrarse dos veces**.

## Sugerencias de conversiones para Google Ads

Desde el **18 de noviembre**, si tu propiedad tiene **eventos clave activos pero ninguna conversión**, Analytics te recomendará crearlas. Las sugerencias aparecen en la página de inicio, en los informes de la sección Publicidad y al vincular una cuenta de Google Ads.

Si aceptas, se crean **conversiones secundarias** en tu cuenta de Google Ads vinculada. Google explica que esto habilita herramientas de la sección Publicidad, como el presupuesto multicanal y la planificación de escenarios. Que sean secundarias importa: en Google Ads, las conversiones secundarias se ven en la columna «Todas las conversiones», pero no se usan para las pujas, salvo que formen parte de un objetivo personalizado. Antes de aceptar, confirma que ese evento clave realmente es un objetivo de negocio (una compra, un formulario enviado) y no algo como un clic cualquiera.

## Alertas cuando los datos de tus clientes llegan mal

La **recopilación de datos proporcionados por el usuario** permite enviar a GA4, con consentimiento, datos como correo, teléfono o dirección, que se convierten en código (hash SHA-256) antes de llegar a Google. Sirve para las conversiones avanzadas de Google Ads, Customer Match y los informes demográficos. Exige tener la propiedad vinculada a Google Ads y acceso de editor o superior.

Desde el **11 de noviembre**, GA4 muestra un **diagnóstico** en Administrar y en los flujos de datos cuando esta función no recibe datos o los recibe con mala calidad. Los avisos más comunes según la ayuda de Google:

| Aviso | Qué suele significar | Qué hacer |
| --- | --- | --- |
| Aún no recibe datos | La función está activa pero no llega nada | Cambiar el método: detección automática, selectores CSS o código manual |
| Pocos datos personales | La detección automática capta poco | Pasar a código manual con Tag Manager o la Google tag |
| Valores vacíos o con error | Datos ausentes en algunas páginas o mal formateados | Probar con Tag Assistant; correo con «@», teléfono con formato internacional (+51…) |
| Faltan campos de dirección | Se envía dirección incompleta | Usar al menos correo o teléfono; si usas dirección, incluir nombre, apellido, país y código postal |

## La nueva fuente «(unassigned imported)»

Desde el **7 de diciembre**, GA4 clasifica como **«(unassigned imported)»** los eventos clave importados fuera de línea (por ejemplo, ventas cargadas desde tu CRM, una hoja de cálculo o BigQuery) que no se pueden asociar a una sesión activa en tu web. Aparecen aparte en los informes de adquisición de tráfico y de usuarios.

Según Google, si este valor sube **significa que tus importaciones funcionan**: son transacciones que las etiquetas de tu web no habían captado. Ojo: aunque esas ventas tengan un GCLID o un User-ID, GA4 las trata por separado de las sesiones normales. No es un error, pero conviene explicarlo en tus informes.

## Checklist para esta semana

1. Entra a **Administrar → Gestor de Datos** (si ya lo ves) y revisa el mapa: busca conexiones en rojo.
2. Haz una lista de tus **importaciones de conversiones** y confirma que cada una está configurada en un solo lugar.
3. Antes de aceptar una **sugerencia de conversión**, verifica que el evento clave sea un objetivo real.
4. Si usas datos proporcionados por el usuario, revisa si aparece algún **diagnóstico** y corrige el formato de correo y teléfono.
5. Avisa a tu equipo que **«(unassigned imported)»** es tráfico esperado si importas ventas.

Si además usas la Google tag o Tag Manager, revisa nuestra guía sobre [la unificación de Google tag y Tag Manager](/blog/google-tag-manager-unificacion-google-tag), y si tus cifras no cuadran con las de Meta o Google Ads, lee [por qué cambian las ventanas de atribución](/blog/ventanas-atribucion-ga4-meta-google-ads).

## En resumen

Las novedades de GA4 de fin de 2026 apuntan a lo mismo: ver mejor de dónde vienen tus datos y aprovecharlos en Google Ads. El Gestor de Datos simplifica la administración, pero trae un riesgo claro de duplicar conversiones si configuras lo mismo en dos sitios. Dedica una hora a revisar tus conexiones e importaciones y tus informes serán más confiables para decidir en qué invertir.

**Fuentes:** [Ayuda de Google Analytics: novedades](https://support.google.com/analytics/answer/9164320?hl=en) · [Ayuda de Google Analytics: Gestor de Datos (beta)](https://support.google.com/analytics/answer/18107176?hl=es) · [Ayuda de Google Analytics: datos proporcionados por el usuario](https://support.google.com/analytics/answer/14077171?hl=en) · [Ayuda de Google Analytics: diagnósticos de datos proporcionados por el usuario](https://support.google.com/analytics/answer/17141398?hl=en) · [Ayuda de Google Analytics: importación de compras y «(unassigned imported)»](https://support.google.com/analytics/answer/16391665?hl=en) · [Ayuda de Google Ads: acciones de conversión principales y secundarias](https://support.google.com/google-ads/answer/11461796?hl=es) · [Search Engine Roundtable: nuevo Data Manager en Google Analytics](https://www.seroundtable.com/data-manager-in-google-analytics-42480.html)
