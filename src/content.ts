export const museum='https://www.museivaticani.va/content/museivaticani/en/collezioni/musei/stanze-di-raffaello/stanza-della-segnatura/scuola-di-atene.html';
export const essays=[
 {id:'cave',category:'CONHECIMENTO',title:'E se as sombras não fossem tudo?',author:'Um encontro com Platão',minutes:3,image:'plato',question:'Qual certeza sua merece ser examinada de novo?',intro:'Entre o que enxergamos e o que compreendemos, existe um caminho. A filosofia começa quando decidimos percorrê-lo.',paragraphs:[
 'Em A República, Platão apresenta pessoas que conhecem apenas sombras projetadas numa parede. A alegoria da caverna pergunta o que acontece quando alguém encontra uma realidade diferente daquela que sempre tomou como certa.',
 'A saída não é confortável: a luz inicialmente confunde. Aprender exige mais do que receber uma informação; exige rever o modo de olhar. E o retorno à caverna recoloca a questão de como compartilhar aquilo que se aprendeu.',
 'Experimente trazer a pergunta para perto. Escolha uma convicção cotidiana: uma impressão sobre alguém, uma notícia, uma ideia de sucesso. O que sustenta essa convicção? Que evidência poderia mudá-la?',
 'Não é preciso desconfiar de tudo. O exercício é distinguir a força de um argumento da familiaridade de uma opinião. Uma ideia repetida muitas vezes ainda pode merecer uma primeira investigação.'
 ],source:'https://classics.mit.edu/Plato/republic.8.vii.html',sourceLabel:'Platão, A República, livro VII — texto em inglês'},
 {id:'habit',category:'ÉTICA',title:'A vida que construímos todos os dias.',author:'Um encontro com Aristóteles',minutes:3,image:'aristotle',question:'Que pequena ação aproxima você da pessoa que deseja ser?',intro:'O que fazemos repetidamente dá forma ao nosso modo de estar no mundo. Pensar a vida também é olhar para os nossos hábitos.',paragraphs:[
 'No livro II da Ética a Nicômaco, Aristóteles relaciona a virtude moral ao hábito. Assim como uma habilidade se desenvolve na prática, o caráter se forma em ações. Saber explicar a justiça não equivale a agir justamente.',
 'Essa prática pede atenção ao contexto. A coragem, por exemplo, não é ignorar todo perigo nem fugir de qualquer risco. Uma boa decisão exige discernimento sobre a situação, em vez de uma regra aplicada mecanicamente.',
 'Pense em um gesto pequeno e repetível: escutar sem interromper, reconhecer um erro, cumprir uma promessa realista. O exercício não é estabelecer uma versão perfeita de si, mas perceber o que suas ações tornam mais provável.',
 'No fim do dia, pergunte: o que pratiquei hoje? Essa pergunta desloca a atenção da imagem que queremos transmitir para a maneira como efetivamente vivemos.'
 ],source:'https://classics.mit.edu/Aristotle/nicomachaen.2.ii.html',sourceLabel:'Aristóteles, Ética a Nicômaco, livro II — texto em inglês'},
 {id:'dialogue',category:'ARTE & FILOSOFIA',title:'Duas mãos. Uma conversa sem fim.',author:'Um encontro com Rafael',minutes:2,image:'architecture',question:'O que você poderia compreender melhor ouvindo uma visão diferente?',intro:'Uma pintura pode fazer uma pergunta. No centro de A Escola de Atenas, dois gestos nos convidam a continuar uma conversa.',paragraphs:[
 'Rafael reúne pensadores da Antiguidade em uma arquitetura renascentista. No centro da cena, Platão aponta para cima e segura o Timeu. Ao seu lado, Aristóteles carrega a Ética e estende a mão diante de si.',
 'O encontro é uma construção artística, não o registro de um instante histórico. Sua força está na forma como aproxima diferentes caminhos de investigação em um mesmo espaço.',
 'Podemos olhar para os dois gestos como um convite editorial: alternar entre ideias amplas e situações concretas. Que princípios orientam uma escolha? E o que a experiência dessa escolha pode ensinar sobre os princípios?',
 'Observe a imagem por alguns segundos antes de procurar uma resposta. A arte oferece a possibilidade de demorar. Talvez uma conversa produtiva comece exatamente aí: no espaço entre olhar, perguntar e escutar.'
 ],source:museum,sourceLabel:'Museus Vaticanos — A Escola de Atenas'}
];
export const prompts=[essays[0].question,essays[1].question,essays[2].question,'Em que momento você mudou de ideia — e o que tornou isso possível?'];
export type Entry={id:string;question:string;text:string;date:string};
export function readEntries():Entry[]{try{const v:unknown=JSON.parse(localStorage.getItem('agora-notes-v1')||'[]');return Array.isArray(v)?v.filter((n):n is Entry=>!!n&&typeof n==='object'&&typeof n.id==='string'&&typeof n.question==='string'&&n.question.length<500&&typeof n.text==='string'&&n.text.length<=3000&&typeof n.date==='string'&&Number.isFinite(Date.parse(n.date))).slice(0,50):[];}catch{return [];}}
export function readProgress():string[]{try{const v:unknown=JSON.parse(localStorage.getItem('agora-progress-v1')||'[]');return Array.isArray(v)?v.filter((id):id is string=>typeof id==='string'&&essays.some(e=>e.id===id)):[];}catch{return [];}}
