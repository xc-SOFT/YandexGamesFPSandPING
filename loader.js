
// ==UserScript==
// @name         Yandex Games FPS and Ping
// @namespace    YandexGamesFPSandPING
// @version      2.0
// @description  Yandex Games FPS and Ping
// @match        *://*/*
// @allFrames    true
// @grant        GM_xmlhttpRequest
// @connect      raw.githubusercontent.com
// @run-at       document-idle
// ==/UserScript==

(function () {
    'use strict';

    // Не запускаем HUD в главном окне браузерной страницы
    if (window.top === window.self) return;

    // Проверяем, что iframe открыт со страницы Яндекс Игр
    let referrer;

    try {
        referrer = new URL(document.referrer);
    } catch (error) {
        return;
    }

    const allowedHost =
        referrer.hostname === 'yandex.ru' ||
        referrer.hostname.endsWith('.yandex.ru') ||
        referrer.hostname === 'yandex.com' ||
        referrer.hostname.endsWith('.yandex.com');

    if (!allowedHost || !referrer.pathname.startsWith('/games/')) {
        return;
    }

    if (window.__FPS_PING_LOADED__) return;
    window.__FPS_PING_LOADED__ = true;

    const SCRIPT_URL =
        'https://raw.githubusercontent.com/xc-SOFT/YandexGamesFPSandPING/main/module.js';

    console.log('[FPSandPING] Загрузка скрипта...');

    GM_xmlhttpRequest({
        method: 'GET',
        url: SCRIPT_URL,
        timeout: 20000,

        onload(response) {
            if (response.status !== 200) {
                console.error('[FPSandPING] HTTP:', response.status);
                return;
            }

            try {
                const execute = new Function(response.responseText);
                execute();

                console.log('[FPSandPING] Скрипт запущен');
            } catch (error) {
                console.error('[FPSandPING] Ошибка запуска:', error);
            }
        },

        onerror(error) {
            console.error('[FPSandPING] Ошибка загрузки:', error);
        },

        ontimeout() {
            console.error('[FPSandPING] Тайм-аут загрузки');
        }
    });
})();
