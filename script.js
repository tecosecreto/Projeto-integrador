const categories={
      manutencao:{title:"Manutenção",number:"01",description:"Cuidados com equipamentos, diagnóstico de problemas e o funcionamento das peças que compõem um computador.",image:"https://images.pexels.com/photos/9242904/pexels-photo-9242904.jpeg",alt:"Hands repairing a motherboard on a metallic surface with yellow earmuffs beside it.",topics:[["Componentes","Conheça as peças e suas funções dentro do equipamento."],["Diagnóstico","Entenda como observar sinais de falhas e desgaste."],["Conservação","Explore cuidados básicos para preservar o hardware."]]},
      aplicativos:{title:"Aplicativos",number:"02",description:"Uma visão sobre programas, ferramentas digitais e as diferentes tarefas que o software ajuda a realizar.",image:"https://images.pexels.com/photos/5348998/pexels-photo-5348998.jpeg",alt:"Collection of vintage floppy disks stored in a desk organizer, ideal for nostalgia-themed projects.",topics:[["Ferramentas","O site apresenta ferramentas como Word, Excel e PowerPoint, explicando como cada uma pode ser utilizada. Elas ajudam na criação de documentos, organização de informações, elaboração de planilhas e desenvolvimento de apresentações sobre segurança digital."],["Usabilidade","O SafeTech Office foi desenvolvido para ser simples, organizado e fácil de utilizar. Os conteúdos são divididos por assuntos, facilitando a navegação e permitindo que os usuários encontrem as informações que procuram sem dificuldades."],["Evolução","O site pode continuar evoluindo com a inclusão de novos conteúdos, atividades, quizzes e ferramentas educativas. Também pode receber melhorias no visual e nas funcionalidades, acompanhando os avanços tecnológicos e oferecendo uma experiência cada vez melhor aos usuários."]]},
      redes:{title:"Redes",number:"03",description:"A infraestrutura física e lógica que permite que dispositivos troquem informações.",image:"https://images.pexels.com/photos/2881224/pexels-photo-2881224.jpeg",alt:"Close-up image of ethernet cables plugged into a network switch, showcasing IT infrastructure.",topics:[["Conexões","São responsáveis por ligar diferentes dispositivos, permitindo que eles se comuniquem e compartilhem informações, podendo acontecer por meio de cabos ou redes sem fio, como o Wi-Fi."],["Protocolos","Para que dois computadores consigam trocar informações, eles precisam seguir determinadas regras, então é justamente isso que os protocolos fazem, pois sem eles, os dispositivos poderiam não conseguir interpretar corretamente as informações recebidas."],["Infraestrutura","É o conjunto de equipamentos e recursos necessários para uma rede funcionar, como os roteadores, switches, servidores e cabos de redes."]]},
      jogos:{title:"Jogos",number:"04",description:"O encontro entre tecnologia, linguagem visual e interação no entretenimento digital.",image:"https://images.pexels.com/photos/4511372/pexels-photo-4511372.jpeg",alt:"Vintage gaming console and controller on wooden desk, capturing nostalgic essence.",topics:[["Plataformas","Dos fliperamas e consoles aos computadores, celulares e jogos em nuvem, os jogos acompanham a evolução dos dispositivos."],["Interação","Teclado, mouse, controles e telas sensíveis ao toque permitem comandar personagens, navegar por menus e interagir com o jogo."],["Criação","Um jogo combina programação, design, arte, animação, sons e histórias para construir regras, cenários e desafios."]]},
      "sistemas-operacionais":{title:"Sistemas Operacionais",number:"05",description:"As estruturas de software que coordenam o hardware e oferecem uma interface para usar o computador.",image:"https://images.pexels.com/photos/9140593/pexels-photo-9140593.jpeg",alt:"Close-up of a vintage Commodore computer with a CRT monitor and keyboard, showing retro technology.",topics:[["1. Fundamentos de sistemas operacionais","São os conceitos básicos de como funciona um sistema operacional. Ele é responsável por gerenciar os recursos do computador, como memória, processador, arquivos e programas. Também permite que os diferentes componentes da máquina trabalhem juntos. Exemplos: Windows, Linux e macOS."],["2. Interfaces","É a forma como o usuário interage com o computador. Existem as interfaces gráficas, que utilizam janelas, ícones e botões, e as interfaces de linha de comando, que permitem executar tarefas digitando comandos no terminal. Cada uma possui suas próprias características e formas de utilização."],["3. Configurações","Permitem personalizar e controlar o funcionamento do sistema operacional. Por meio delas, podemos configurar a internet, alterar senhas, criar usuários, instalar programas, conectar dispositivos e realizar atualizações. Essas configurações ajudam a manter o computador organizado, seguro e funcionando corretamente."],["Para memorizar","Fundamentos: como funciona o sistema.\nInterfaces: como o usuário interage com ele.\nConfigurações: como personalizar e controlar o sistema."]]}
    };
    const home=document.getElementById("home-view"),category=document.getElementById("category-view"),about=document.getElementById("about-view");
    const nav=document.getElementById("primary-nav"),toggle=document.getElementById("menu-toggle");
    function render(){
      const route=decodeURIComponent(location.hash.slice(1))||"inicio";
      const key=categories[route]?route:route==="sobre"?"sobre":"inicio";
      home.hidden=key!=="inicio";category.hidden=!categories[key];about.hidden=key!=="sobre";
      document.getElementById("game-embed").hidden=key!=="jogos";
      document.getElementById("maintenance-game-embed").hidden=key!=="manutencao";
  document.getElementById("maintenance-article").hidden=key!=="manutencao";
      document.getElementById("safetech-embed").hidden=key!=="aplicativos";
      document.getElementById("techworld-embed").hidden=key!=="redes";
      document.getElementById("os-canva-embed").hidden=key!=="sistemas-operacionais";
      if(categories[key]){
        const item=categories[key];
        document.getElementById("category-eyebrow").textContent="CYBER NEWS / EDITORIA "+item.number;
        document.getElementById("category-title").textContent=item.title;
        document.getElementById("category-description").textContent=item.description;
        const image=document.getElementById("category-image");image.src=item.image;image.alt=item.alt;
        const topics=document.getElementById("category-topics");topics.replaceChildren();
        item.topics.forEach(([title,text])=>{
          const article=document.createElement("article");article.className="content-slot canva-card";
          const heading=document.createElement("h3");heading.textContent=title;
          const paragraph=document.createElement("p");paragraph.textContent=text;
          article.append(heading,paragraph);topics.append(article);
        });
      }
      document.querySelectorAll(".nav a").forEach(a=>{
        const active=a.getAttribute("href")==="#"+key;
        a.classList.toggle("active",active);
        if(active)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");
      });
      document.title=(key==="inicio"?"CYBER NEWS":key==="sobre"?"Sobre | CYBER NEWS":categories[key].title+" | CYBER NEWS");
      nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-label","Abrir menu");
      window.scrollTo({top:0,behavior:"instant"});
    }
    toggle.addEventListener("click",()=>{
      const open=nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded",String(open));
      toggle.setAttribute("aria-label",open?"Fechar menu":"Abrir menu");
    });
    window.addEventListener("hashchange",render);
    render();
    lucide.createIcons();


/* Controles de tela cheia dos projetos interativos incorporados */
document.querySelectorAll(".fullscreen-button").forEach(button=>{
  const frame=button.closest(".game-embed")?.querySelector("iframe");
  if(!frame)return;
  button.addEventListener("click",async()=>{
    try{
      if(document.fullscreenElement){
        await document.exitFullscreen();
      }else if(frame.requestFullscreen){
        await frame.requestFullscreen();
      }else if(frame.webkitRequestFullscreen){
        frame.webkitRequestFullscreen();
      }else{
        throw new Error("Tela cheia não suportada neste navegador.");
      }
    }catch(error){
      button.textContent="Tela cheia indisponível";
      button.disabled=true;
    }
  });
  document.addEventListener("fullscreenchange",()=>{
    const active=document.fullscreenElement===frame;
    button.innerHTML=active?'Sair da tela cheia <span aria-hidden="true">⛶</span>':'Tela cheia <span aria-hidden="true">⛶</span>';
    button.setAttribute("aria-label",active?"Sair da tela cheia":"Abrir em tela cheia");
  });
});
