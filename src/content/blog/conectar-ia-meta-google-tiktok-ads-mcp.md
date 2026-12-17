---
title: 'Claude y ChatGPT en tus campañas: los conectores oficiales de Meta, Google y TikTok Ads'
slug: conectar-ia-meta-google-tiktok-ads-mcp
description: 'Meta, Google y TikTok ya permiten conectar Claude o ChatGPT a tus cuentas publicitarias. Qué hace cada conector oficial y cómo usarlo sin riesgos.'
date: 2026-12-16
category: ia-automatizacion
cover: /images/blog/categorias/ia-automatizacion.jpg
coverAlt: 'Portada del blog de GrowLab sobre inteligencia artificial y automatización'
author: GrowLab
tags: [MCP, Meta Ads, Google Ads, TikTok Ads, inteligencia artificial, automatización]
---

Hasta hace poco, pedirle a una IA que revisara tus campañas significaba descargar reportes, pegarlos en el chat y copiar las respuestas a mano en el administrador de anuncios. En 2026 eso cambió: **Meta, Google y TikTok ya tienen conectores oficiales** que permiten a asistentes como Claude o ChatGPT leer los datos de tus cuentas publicitarias y, en algunos casos, hacer cambios directamente.

Todos se basan en el mismo estándar, el **Model Context Protocol (MCP)**, pero no hacen lo mismo ni se configuran igual. En esta guía te explicamos qué permite cada uno, qué necesitas para usarlo y qué precauciones tomar antes de darle a una IA acceso a tu presupuesto.

## Qué es un servidor MCP, en pocas palabras

Un servidor MCP es un «puente» estandarizado entre un asistente de IA y una plataforma. En lugar de que cada herramienta programe su propia integración, la plataforma publica una lista de **herramientas** (consultar un reporte, crear un anuncio, pausar un conjunto de anuncios…) y el asistente las usa cuando se lo pides en lenguaje natural.

Es la misma lógica que vimos con el [conector de Shopify para Claude](/blog/claude-shopify-conector): tú conversas y la IA ejecuta acciones dentro de la plataforma, con los permisos que le hayas dado.

## Meta Ads: el más completo

Meta lanzó sus **conectores de IA para anuncios** (Ads AI Connectors) en **beta abierta el 29 de abril de 2026**, disponibles para los anunciantes elegibles de todo el mundo, según Digiday. Desde el lanzamiento funcionan con asistentes compatibles con MCP como **ChatGPT y Claude**.

Según la documentación para desarrolladores de Meta, el servidor está alojado por Meta en `https://mcp.facebook.com/ads` y agrupa sus herramientas en siete áreas:

- **Reportes** de rendimiento de campañas.
- **Creación y edición** de campañas, conjuntos de anuncios y anuncios.
- **Catálogos**: crearlos, cargar productos y revisar problemas del feed.
- **Señales y conjuntos de datos**: estado y calidad de tus señales (píxel, API de conversiones).
- **Ayuda**: búsqueda en el Centro de ayuda para empresas de Meta.
- **Pruebas A/B y estudios de lift** de conversiones.
- **Historial de actividad** de la cuenta publicitaria.

La conexión se hace con tu inicio de sesión de Facebook (Facebook Login for Business). Además, Meta incorporó **reglas para agentes** que definen qué acciones puede hacer una IA en cada cuenta o catálogo: por ejemplo, puedes darle acceso de lectura a los datos de rendimiento **sin permitirle cambiar presupuestos, campañas ni creatividades**.

## TikTok Ads: cientos de herramientas sin código

TikTok presentó su servidor MCP en **TikTok World, el 13 de mayo de 2026**, con la idea de que los anunciantes conecten sus propios agentes de IA para crear, gestionar y optimizar campañas.

Según el Centro de ayuda de TikTok for Business, el servidor cubre **gestión de campañas, reportes, configuración de audiencias y operaciones con creatividades**, y **no requiere credenciales de desarrollador, claves de API ni programación**. Tiene dos modos:

- **Divulgación completa**: carga alrededor de **400 herramientas** al conectarse (TikTok lo recomienda para Claude).
- **Divulgación progresiva**: carga unas **40 herramientas básicas** y el resto se descubre según se necesite, útil para asistentes con menos capacidad de contexto.

## Google Ads: más técnico y con límites claros

Google fue el primero: publicó su servidor MCP **de código abierto el 7 de octubre de 2025**, inicialmente **solo de lectura**, pensado para reportes y diagnósticos.

Hoy la documentación oficial lo describe como de **«lectura y modificación parcial»**. Puede consultar tus datos con consultas estructuradas, crear **recursos** (textos, imágenes, videos de YouTube, enlaces de sitio, textos destacados) y gestionar **etiquetas**. En cambio, **no puede crear ni modificar campañas, grupos de anuncios, anuncios, presupuestos ni pujas**. Los cambios siguen un flujo de «proponer y confirmar».

La diferencia está en la instalación: necesitas un **proyecto de Google Cloud** con la API de Google Ads habilitada y un nivel de acceso de producción aprobado, además de configurar OAuth. Es una opción pensada para equipos con algo de perfil técnico o con apoyo de una agencia.

## Comparación rápida

| | Meta Ads | TikTok Ads | Google Ads |
| --- | --- | --- | --- |
| Lanzamiento | Beta abierta, abril 2026 | Mayo 2026 | Octubre 2025 (código abierto) |
| Lectura de reportes | Sí | Sí | Sí |
| Crear o editar campañas | Sí | Sí | No |
| Instalación | Inicio de sesión de Facebook | Sin credenciales de desarrollador | Proyecto de Google Cloud y OAuth |
| Control de permisos | Reglas para agentes por cuenta | No detallado en su ayuda | Configuración solo lectura posible |

## Para qué te sirve (y para qué no)

Los usos con más sentido para una pyme son los de **análisis y orden**: preguntar «¿qué conjuntos de anuncios gastaron más esta semana sin generar ventas?», comparar periodos, detectar anuncios con frecuencia alta o revisar el estado de tus señales de conversión sin abrir cinco pantallas. Si te interesa este enfoque dentro de Google, también puedes revisar [Ask Advisor en Google Ads y Analytics](/blog/ask-advisor-google-ads-analytics).

Lo que no cambia: la IA **no conoce tu negocio** mejor que tú. Puede proponer subir un presupuesto o pausar un anuncio con argumentos que suenan bien y aun así equivocarse, por ejemplo si tus conversiones no están bien medidas.

## Checklist antes de conectar una IA a tus anuncios

1. **Empieza en modo lectura**: usa la IA para reportes y análisis antes de permitirle cambios.
2. **Limita permisos** con las reglas de agentes de Meta o una configuración de solo lectura en Google.
3. **Usa solo los conectores oficiales** o proveedores de confianza: un conector de terceros también tiene acceso a tus datos.
4. **Revisa cada cambio propuesto** antes de confirmarlo, sobre todo presupuestos y segmentación.
5. **Verifica tu medición**: si el píxel o las conversiones fallan, la IA optimizará con datos equivocados.
6. **Revisa el historial de cambios** de la cuenta cada semana para saber qué hizo la IA.

## En resumen

Las tres grandes plataformas de anuncios ya abrieron la puerta a la IA: **Meta y TikTok** permiten gestionar campañas completas desde Claude o ChatGPT, mientras que **Google** se limita por ahora a reportes, recursos y etiquetas, con una instalación más técnica. Bien usados, estos conectores ahorran horas de reportes; la decisión final sobre tu presupuesto debe seguir siendo tuya.

**Fuentes:** [Meta for Developers: ads MCP server](https://developers.facebook.com/documentation/ads-commerce/ads-ai-connectors/ads-mcp-server/ads-mcp-server-overview) · [Meta for Developers: apertura del servidor MCP de anuncios](https://developers.facebook.com/blog/post/2026/07/16/meta-ads-mcp-server/) · [Digiday: Meta abre su ecosistema publicitario a herramientas de IA](https://digiday.com/marketing/meta-opens-its-ad-ecosystem-to-third-party-ai-tools/) · [Centro de ayuda de TikTok for Business: servidor MCP](https://ads.tiktok.com/resources/help/article/about-tiktok-for-business-mcp-server) · [Digiday: TikTok lanza su servidor MCP](https://digiday.com/media/tiktok-launches-mcp-server-to-let-ai-agents-run-campaigns/) · [Google Ads API: servidor MCP](https://developers.google.com/google-ads/api/docs/developer-toolkit/mcp-server) · [Blog de Google Ads para desarrolladores: servidor MCP de código abierto](https://developers.google.com/ads/blog/posts/2025/10/open-source-google-ads-api-mcp-server)
