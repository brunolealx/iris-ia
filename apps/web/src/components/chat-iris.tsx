'use client';

import { useEffect } from 'react';

/**
 * Chat da Iris na página inicial: o assistente "Iris – Atendimento" do MyChatBot
 * responde quem visita o site e coleta os dados de quem quer contratar.
 */
const CSS = 'https://storage.googleapis.com/mychatbot-widget-assets/v1/style.css';
const JS = 'https://storage.googleapis.com/mychatbot-widget-assets/v1/widget.js';

type MyChatBotGlobal = { mount: (sel: string, cfg: Record<string, unknown>) => void };

export function ChatIris() {
  useEffect(() => {
    if (document.getElementById('my-chat-widget-script')) return;

    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = CSS;
    document.head.appendChild(link);

    const script = document.createElement('script');
    script.id = 'my-chat-widget-script';
    script.src = JS;
    script.async = true;
    script.onload = () => {
      const mcb = (window as unknown as { MyChatBot?: MyChatBotGlobal }).MyChatBot;
      mcb?.mount('#my-chat-widget-container', {
        account_id: '3a7b41a6-2aa9-451f-b327-9850cd9e9f1b',
        widget_id: 'iris-site',
        api_url: 'https://api.mychatbot.app',
        assistant_name: 'Iris',
        color: '#22c55e',
        lang: 'en',
        ad_widget_title: 'Fale com a Iris',
        ad_widget_description: 'Atendimento com IA para lojistas',
        ad_popup_messages: ['Quer ver a Iris atendendo seus clientes? Pergunte aqui 👋'],
      });
    };
    document.body.appendChild(script);
  }, []);

  return <div id="my-chat-widget-container" />;
}
