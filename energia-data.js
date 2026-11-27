/* Learning material paraphrased from the 14 user-supplied Science Bits screenshots, 2026-11-27. */
const ENERGY_FORMS = [
 {id:'mecanica',ca:'Energia mecànica',uk:'Механічна енергія',icon:'⚙',def:'És l’energia del moviment i de la posició.',du:'Це енергія руху та положення.',ex:'Una bicicleta en moviment i una pilota en un lloc alt tenen energia mecànica.',eu:'Велосипед, який рухається, і м’яч на висоті мають механічну енергію.'},
 {id:'termica',ca:'Energia tèrmica',uk:'Теплова енергія',icon:'♨',def:'Està relacionada amb la temperatura dels objectes.',du:'Вона пов’язана з температурою предметів.',ex:'L’energia tèrmica passa d’un objecte calent a un de més fred.',eu:'Теплова енергія переходить від гарячого предмета до холоднішого.'},
 {id:'sonora',ca:'Energia sonora',uk:'Звукова енергія',icon:'♫',def:'És l’energia associada al so.',du:'Це енергія, пов’язана зі звуком.',ex:'Un altaveu que sona emet energia sonora.',eu:'Динамік, який звучить, випромінює звукову енергію.'},
 {id:'luminica',ca:'Energia lumínica',uk:'Світлова енергія',icon:'☀',def:'És l’energia associada a la llum.',du:'Це енергія, пов’язана зі світлом.',ex:'La llum del Sol ens aporta energia lumínica.',eu:'Сонячне світло приносить нам світлову енергію.'},
 {id:'quimica',ca:'Energia química',uk:'Хімічна енергія',icon:'⚗',def:'És l’energia emmagatzemada en els materials i les substàncies.',du:'Це енергія, запасена в матеріалах і речовинах.',ex:'Els aliments i la gasolina contenen energia química.',eu:'Їжа та бензин містять хімічну енергію.'},
 {id:'nuclear',ca:'Energia nuclear',uk:'Ядерна енергія',icon:'⚛',def:'És l’energia que hi ha al nucli dels àtoms.',du:'Це енергія, яка міститься в ядрах атомів.',ex:'Substàncies radioactives com l’urani poden alliberar energia nuclear.',eu:'Радіоактивні речовини, наприклад уран, можуть вивільняти ядерну енергію.'},
 {id:'electrica',ca:'Energia elèctrica',uk:'Електрична енергія',icon:'ϟ',def:'És l’energia associada a l’electricitat.',du:'Це енергія, пов’язана з електрикою.',ex:'Un llamp allibera energia elèctrica.',eu:'Блискавка вивільняє електричну енергію.'},
 {id:'magnetica',ca:'Energia magnètica',uk:'Магнітна енергія',icon:'∩',def:'És l’energia associada al magnetisme.',du:'Це енергія, пов’язана з магнетизмом.',ex:'Dos imants es poden atreure o repel·lir.',eu:'Два магніти можуть притягуватися або відштовхуватися.'}
];
const ENERGY_THEORY = [
 {id:'canvis',ca:'Tot canvia',uk:'Усе змінюється',pairs:[
 ['Un canvi passa quan un objecte és diferent de com era abans.','Зміна відбувається, коли предмет стає іншим, ніж був раніше.'],
 ['Poden canviar la forma, la temperatura, el moviment o la posició.','Можуть змінюватися форма, температура, рух або положення.'],
 ['Per exemple, una poma tallada es torna marró.','Наприклад, розрізане яблуко стає коричневим.'],
 ['Un canvi de lloc també és un canvi, encara que la forma sigui igual.','Переміщення теж є зміною, навіть якщо форма залишилася тією самою.']]},
 {id:'energia',ca:'Què és l’energia?',uk:'Що таке енергія?',pairs:[
 ['L’energia és la capacitat de canviar i de produir canvis en altres objectes.','Енергія — це здатність змінюватися та спричиняти зміни в інших предметах.'],
 ['No podem veure ni tocar l’energia directament.','Ми не можемо безпосередньо побачити або торкнутися енергії.'],
 ['L’energia no és un objecte: no ocupa espai ni té pes.','Енергія — не предмет: вона не займає місця й не має ваги.'],
 ['Detectem l’energia pels canvis que produeix.','Ми виявляємо енергію за змінами, які вона спричиняє.'],
 ['Més energia disponible pot permetre un canvi més gran.','Більший запас доступної енергії може спричинити більшу зміну.'],
 ['L’energia d’un objecte depèn, entre altres coses, de la temperatura, la posició, el moviment i el combustible.','Енергія предмета залежить, зокрема, від температури, положення, руху та палива.']]},
 {id:'forcat',ca:'Canvi forçat o espontani?',uk:'Вимушена чи самовільна зміна?',pairs:[
 ['En aquest tema, un canvi forçat passa quan un objecte rep energia per canviar.','У цій темі вимушена зміна відбувається, коли предмет отримує енергію для зміни.'],
 ['La noia estira la corda i dona energia al sac per aixecar-lo.','Дівчинка тягне мотузку й передає мішку енергію, щоб його підняти.'],
 ['Un canvi espontani passa quan l’objecte utilitza l’energia que ja té.','Самовільна зміна відбувається, коли предмет використовує енергію, яку вже має.'],
 ['Quan deixem anar la corda, el sac cau i utilitza l’energia acumulada en aixecar-lo.','Коли ми відпускаємо мотузку, мішок падає й використовує енергію, запасену під час піднімання.'],
 ['Espontani no vol dir sense energia.','Самовільний не означає «без енергії».']]},
 {id:'conservacio',ca:'L’energia es conserva',uk:'Енергія зберігається',pairs:[
 ['L’energia no es crea ni es destrueix.','Енергія не виникає з нічого й не знищується.'],
 ['La quantitat total d’energia es conserva.','Загальна кількість енергії зберігається.'],
 ['Es transforma quan canvia de forma.','Вона перетворюється, коли змінює форму.'],
 ['En una làmpada, l’energia elèctrica es transforma en energia lumínica i tèrmica.','У лампі електрична енергія перетворюється на світлову й теплову.'],
 ['Es transfereix quan passa d’un objecte a un altre.','Вона передається, коли переходить від одного предмета до іншого.'],
 ['Una tassa calenta transfereix energia tèrmica a les mans.','Гаряча чашка передає теплову енергію рукам.'],
 ['Es transporta quan passa d’un lloc a un altre.','Вона переноситься, коли переходить з одного місця в інше.'],
 ['Els cables transporten energia elèctrica fins a casa.','Кабелі переносять електричну енергію до будинку.']]},
 {id:'degradacio',ca:'Què vol dir que es degrada?',uk:'Що означає деградація енергії?',pairs:[
 ['L’energia es degrada quan passa a formes o llocs on és menys útil per fer el que volem.','Енергія деградує, коли переходить у форми або місця, де вона менш придатна для потрібної нам дії.'],
 ['Una pilota que bota transfereix energia al terra i a l’aire.','М’яч, який відскакує, передає енергію підлозі й повітрю.'],
 ['Part de la seva energia mecànica es transforma en energia tèrmica i sonora.','Частина його механічної енергії перетворюється на теплову та звукову.'],
 ['Per això, cada bot és més baix fins que la pilota s’atura.','Тому кожен відскок стає нижчим, доки м’яч не зупиниться.'],
 ['L’energia no ha desaparegut: s’ha repartit per l’entorn i és menys útil per fer botar la pilota.','Енергія не зникла: вона розсіялася в довкіллі й стала менш придатною для підстрибування м’яча.'],
 ['Quan una bicicleta frena, els frens i les superfícies en contacte s’escalfen.','Коли велосипед гальмує, гальма й поверхні, що контактують, нагріваються.'],
 ['Conservar energia no vol dir que la puguem aprofitar sense límit.','Збереження енергії не означає, що ми можемо використовувати її без обмежень.']]}
];
const ENERGY_UK = [
 ['Головна думка','Енергія дає можливість спричиняти зміни: рухати, нагрівати, освітлювати або змінювати форму предметів. Ми бачимо не саму енергію, а її дію.'],
 ['Звідки беруться зміни?','Щоб підняти мішок, ми передаємо йому енергію — це вимушена зміна. Коли відпускаємо мішок, він падає завдяки вже запасеній енергії — це самовільна зміна.'],
 ['Вісім форм','Механічна — рух і положення; теплова — температура; звукова — звук; світлова — світло; хімічна — запас у речовинах, зокрема їжі й паливі; ядерна — ядра атомів; електрична — електрика; магнітна — магнетизм.'],
 ['Енергія не зникає','Лампа перетворює електричну енергію на світло й тепло. Гаряча чашка передає тепло рукам. Кабелі переносять енергію з одного місця в інше.'],
 ['Тоді чому м’яч зупиняється?','Під час кожного відскоку частина механічної енергії переходить у тепло й звук та розсіюється в довкіллі. Енергія залишається, але вже не може так само підкидати м’яч. Це називають деградацією енергії.']
];
const ENERGY_WORDS = [
 ['concepts','l’energia','енергія'],['concepts','el canvi','зміна'],['concepts','la capacitat','здатність'],['concepts','la propietat','властивість'],['concepts','l’objecte','предмет'],['concepts','la substància','речовина'],['concepts','la forma','форма'],['concepts','la temperatura','температура'],['concepts','el moviment','рух'],['concepts','la posició','положення'],
 ['forms','l’energia mecànica','механічна енергія'],['forms','l’energia tèrmica','теплова енергія'],['forms','l’energia sonora','звукова енергія'],['forms','l’energia lumínica','світлова енергія'],['forms','l’energia química','хімічна енергія'],['forms','l’energia nuclear','ядерна енергія'],['forms','l’energia elèctrica','електрична енергія'],['forms','l’energia magnètica','магнітна енергія'],
 ['examples','la llum','світло'],['examples','el so','звук'],['examples','l’electricitat','електрика'],['examples','l’imant','магніт'],['examples','el combustible','паливо'],['examples','els aliments','їжа'],['examples','el llamp','блискавка'],['examples','l’entorn','довкілля'],['examples','la calor','тепло'],['examples','la velocitat','швидкість'],
 ['actions','canviar','змінюватися'],['actions','produir canvis','спричиняти зміни'],['actions','escalfar','нагрівати'],['actions','refredar','охолоджувати'],['actions','aixecar','піднімати'],['actions','caure','падати'],['actions','botar','відскакувати'],['actions','frenar','гальмувати'],['actions','atreure','притягувати'],['actions','repel·lir','відштовхувати'],
 ['properties','el canvi forçat','вимушена зміна'],['properties','el canvi espontani','самовільна зміна'],['properties','transformar-se','перетворюватися'],['properties','transferir','передавати'],['properties','transportar','переносити'],['properties','conservar-se','зберігатися'],['properties','degradar-se','ставати менш придатною для використання'],['properties','alliberar energia','вивільняти енергію'],['properties','acumular energia','накопичувати енергію'],['properties','aprofitar energia','використовувати енергію']
].map((w,i)=>({id:'energy-word-'+(i+1),group:w[0],ca:w[1],uk:w[2]}));
const ENERGY_GROUPS=[['all','Totes les paraules','Усі слова'],['concepts','Conceptes','Поняття'],['forms','Formes d’energia','Форми енергії'],['examples','Exemples','Приклади'],['actions','Accions','Дії'],['properties','Canvis i propietats','Зміни та властивості']];
const ENERGY_ASSEMBLE=[
 ['L’energia|és la capacitat|de produir canvis.','Енергія — це здатність спричиняти зміни.'],
 ['Un canvi forçat|passa quan l’objecte|rep energia.','Вимушена зміна відбувається, коли предмет отримує енергію.'],
 ['Un canvi espontani|utilitza l’energia|que l’objecte ja té.','Самовільна зміна використовує енергію, яку предмет уже має.'],
 ['L’energia mecànica|està relacionada|amb el moviment i la posició.','Механічна енергія пов’язана з рухом і положенням.'],
 ['L’energia tèrmica|passa de l’objecte calent|al més fred.','Теплова енергія переходить від гарячого предмета до холоднішого.'],
 ['Els aliments|contenen|energia química.','Їжа містить хімічну енергію.'],
 ['L’energia|no es crea|ni es destrueix.','Енергія не виникає з нічого й не знищується.'],
 ['Quan l’energia canvia de forma,|diem que|es transforma.','Коли енергія змінює форму, ми кажемо, що вона перетворюється.'],
 ['La pilota bota menys|perquè part de l’energia|passa a l’entorn.','М’яч відскакує нижче, бо частина енергії переходить у довкілля.'],
 ['L’energia degradada|encara existeix,|però és menys útil.','Енергія після деградації існує, але є менш придатною для використання.']
].map((x,i)=>({id:'build-'+i,parts:x[0].split('|'),q:'Ordena la frase.',qu:'Склади речення.',uk:x[1]}));
const ENERGY_EXAMPLES=[
 ['Una bicicleta es mou.','Велосипед рухається.','mecanica'],['Una pilota és a dalt d’un prestatge.','М’яч лежить на високій полиці.','mecanica'],['Un saltador cau a gran velocitat.','Парашутист падає з великою швидкістю.','mecanica'],
 ['L’aigua calenta escalfa una cullera.','Гаряча вода нагріває ложку.','termica'],['Un glaçó rep energia d’una beguda més calenta.','Кубик льоду отримує енергію від теплішого напою.','termica'],['Una olla calenta escalfa l’aigua.','Гаряча каструля нагріває воду.','termica'],
 ['Un altaveu emet música.','Динамік відтворює музику.','sonora'],['Una campana sona.','Дзвоник звучить.','sonora'],['Sentim un tambor.','Ми чуємо барабан.','sonora'],
 ['La llum del Sol arriba a la Terra.','Сонячне світло досягає Землі.','luminica'],['Una llanterna emet llum.','Ліхтарик випромінює світло.','luminica'],['Una bombeta il·lumina l’habitació.','Лампочка освітлює кімнату.','luminica'],
 ['L’energia està emmagatzemada en una poma.','Енергія запасена в яблуці.','quimica'],['La gasolina conté energia.','Бензин містить енергію.','quimica'],['La fusta és un combustible.','Деревина є паливом.','quimica'],
 ['L’urani radioactiu allibera energia.','Радіоактивний уран вивільняє енергію.','nuclear'],['L’energia és al nucli d’un àtom.','Енергія міститься в ядрі атома.','nuclear'],
 ['Un llamp allibera aquesta energia.','Блискавка вивільняє цю енергію.','electrica'],['El corrent arriba a un electrodomèstic.','Струм надходить до побутового приладу.','electrica'],
 ['Dos imants s’atreuen.','Два магніти притягуються.','magnetica'],['Dos imants es repel·leixen.','Два магніти відштовхуються.','magnetica']
].map((x,i)=>({id:'form-'+i,q:x[0],qu:x[1],answer:x[2]}));
const ENERGY_CHECKS=[
 ['Què ens permet detectar l’energia?','Що дає змогу виявити енергію?',['Els canvis','El seu color','El seu pes'],'Els canvis','Ми виявляємо енергію за змінами, які вона спричиняє.'],
 ['La noia aixeca el sac i li dona energia.','Дівчинка піднімає мішок і передає йому енергію.',['Canvi forçat','Canvi espontani'],'Canvi forçat','Мішок отримує енергію від дівчинки.'],
 ['El sac cau quan deixem anar la corda.','Мішок падає, коли ми відпускаємо мотузку.',['Canvi forçat','Canvi espontani'],'Canvi espontani','Він використовує вже запасену енергію.'],
 ['Un canvi espontani necessita energia?','Чи потребує самовільна зміна енергії?',['Sí, utilitza energia que ja té','No, passa sense energia'],'Sí, utilitza energia que ja té','Самовільний не означає «без енергії».'],
 ['Cap a on passa l’energia tèrmica?','У якому напрямку переходить теплова енергія?',['Del calent al més fred','Del fred al més calent, tota sola'],'Del calent al més fred','Теплова енергія самовільно переходить до холоднішого предмета.'],
 ['L’energia canvia de forma.','Енергія змінює форму.',['Es transforma','Es transporta','Es destrueix'],'Es transforma','Перетворення — це зміна форми енергії.'],
 ['L’energia passa d’un objecte a un altre.','Енергія переходить від одного предмета до іншого.',['Es transfereix','Es crea','Desapareix'],'Es transfereix','Передавання — це перехід між предметами.'],
 ['L’energia passa d’un lloc a un altre.','Енергія переходить з одного місця в інше.',['Es transporta','Es destrueix','Apareix del no-res'],'Es transporta','Перенесення — це перехід між місцями.'],
 ['Què produeix una làmpada amb energia elèctrica?','Що виробляє лампа з електричної енергії?',['Llum i energia tèrmica','Només energia química','Cap canvi'],'Llum i energia tèrmica','Лампа світить і нагрівається.'],
 ['La pilota s’atura: què passa amb l’energia?','М’яч зупинився: що сталося з енергією?',['Passa a l’entorn i es transforma','Deixa d’existir','Es crea de nou'],'Passa a l’entorn i es transforma','Енергія зберігається, але стає менш придатною для нового відскоку.'],
 ['Podem veure l’energia directament?','Чи можемо ми безпосередньо побачити енергію?',['No, veiem els seus efectes','Sí, sempre és blava'],'No, veiem els seus efectes','Ми бачимо дію енергії.'],
 ['Si un objecte guanya energia, què passa?','Що відбувається, якщо предмет отримує енергію?',['Altres objectes en perden','L’energia apareix del no-res'],'Altres objectes en perden','Енергія переходить між предметами, а не виникає з нічого.'],
 ['Per què cal estalviar energia?','Чому потрібно ощадливо використовувати енергію?',['Perquè es degrada i no tota és aprofitable','Perquè sempre desapareix'],'Perquè es degrada i no tota és aprofitable','Загальна кількість зберігається, але придатність для використання зменшується.'],
 ['Una flama més gran escalfa més xocolata en el mateix temps.','Більше полум’я нагріває більше шоколаду за однаковий час.',['Transfereix més energia','No transfereix energia'],'Transfereix més energia','Більша передана енергія може спричинити більшу зміну.'],
 ['Què canvia quan traslladem una cadira?','Що змінюється, коли ми переносимо стілець?',['La posició','Sempre la substància'],'La posició','Зміна положення теж є зміною.'],
 ['Una bola de neu més amunt pot fer un canvi més gran en caure.','Снігова куля вище може спричинити більшу зміну під час падіння.',['Té més energia per la seva posició','No té energia fins que toca el terra'],'Té més energia per la seva posició','Положення на висоті пов’язане з механічною енергією.']
].map((x,i)=>({id:'check-'+i,q:x[0],qu:x[1],options:x[2],answer:x[3],explain:x[4]}));
const ENERGY_WRITE=[
 ...ENERGY_FORMS.map(f=>({id:'write-'+f.id,q:f.def+' Escriu el nom de la forma d’energia.',qu:f.du+' Напиши назву форми енергії.',answer:f.ca,accept:[f.ca,f.ca.replace('Energia ','')],hint:f.ca.slice(0,9),explain:f.ex,explainUk:f.eu})),
 {id:'write-change',q:'Un objecte rep energia per canviar: és un canvi ___.',qu:'Предмет отримує енергію для зміни: це ___ зміна.',answer:'forçat',hint:'for…'},
 {id:'write-spont',q:'Un objecte utilitza l’energia que ja té: és un canvi ___.',qu:'Предмет використовує вже наявну енергію: це ___ зміна.',answer:'espontani',hint:'espon…'},
 {id:'write-conserve',q:'L’energia no es crea ni es destrueix: es ___.',qu:'Енергія не виникає з нічого й не знищується: вона ___.',answer:'conserva',hint:'con…'},
 {id:'write-transform',q:'L’energia canvia de forma: es ___.',qu:'Енергія змінює форму: вона ___.',answer:'transforma',hint:'trans…'},
 {id:'write-transfer',q:'L’energia passa d’un objecte a un altre: es ___.',qu:'Енергія переходить від одного предмета до іншого: вона ___.',answer:'transfereix',hint:'transf…'},
 {id:'write-transport',q:'L’energia passa d’un lloc a un altre: es ___.',qu:'Енергія переходить з одного місця в інше: вона ___.',answer:'transporta',hint:'transp…'},
 {id:'write-degrade',q:'L’energia es torna menys útil per fer el que volem: es ___.',qu:'Енергія стає менш придатною для потрібної дії: вона ___.',answer:'degrada',hint:'de…'}
];

const ENERGY_OPTION_UK={"Els canvis": "Зміни", "El seu color": "Її колір", "El seu pes": "Її вага", "Canvi forçat": "Вимушена зміна", "Canvi espontani": "Самовільна зміна", "Sí, utilitza energia que ja té": "Так, використовує вже наявну енергію", "No, passa sense energia": "Ні, відбувається без енергії", "Del calent al més fred": "Від гарячого до холоднішого", "Del fred al més calent, tota sola": "Від холодного до гарячішого, самовільно", "Es transforma": "Перетворюється", "Es transporta": "Переноситься", "Es destrueix": "Знищується", "Es transfereix": "Передається", "Es crea": "Виникає", "Desapareix": "Зникає", "Apareix del no-res": "Виникає з нічого", "Llum i energia tèrmica": "Світло й теплова енергія", "Només energia química": "Лише хімічна енергія", "Cap canvi": "Жодної зміни", "Passa a l’entorn i es transforma": "Переходить у довкілля й перетворюється", "Deixa d’existir": "Перестає існувати", "Es crea de nou": "Виникає знову", "No, veiem els seus efectes": "Ні, ми бачимо її дію", "Sí, sempre és blava": "Так, вона завжди синя", "Altres objectes en perden": "Інші предмети її втрачають", "L’energia apareix del no-res": "Енергія виникає з нічого", "Perquè es degrada i no tota és aprofitable": "Бо вона деградує й не вся придатна для використання", "Perquè sempre desapareix": "Бо вона завжди зникає", "Transfereix més energia": "Передає більше енергії", "No transfereix energia": "Не передає енергію", "La posició": "Положення", "Sempre la substància": "Завжди речовина", "Té més energia per la seva posició": "Має більше енергії завдяки положенню", "No té energia fins que toca el terra": "Не має енергії, доки не торкнеться землі"};


const ENERGY_DEFINITIONS=[
  {
    "id": "def-energia",
    "q": "Defineix: L’energia",
    "qu": "Дай визначення: Енергія",
    "answer": "És la capacitat de canviar i de produir canvis.",
    "answerUk": "Це здатність змінюватися та спричиняти зміни.",
    "points": [
      [
        "Capacitat de canviar",
        "Здатність змінюватися"
      ],
      [
        "Produir canvis en altres objectes",
        "Спричиняти зміни в інших предметах"
      ]
    ]
  },
  {
    "id": "def-canvi",
    "q": "Defineix: Un canvi",
    "qu": "Дай визначення: Зміна",
    "answer": "És quan una propietat, el moviment o la posició d’un objecte és diferent d’abans.",
    "answerUk": "Це коли властивість, рух або положення предмета відрізняються від попередніх.",
    "points": [
      [
        "Una diferència respecte d’abans",
        "Відмінність від попереднього стану"
      ],
      [
        "Pot canviar una propietat, el moviment o la posició",
        "Може змінитися властивість, рух або положення"
      ]
    ]
  },
  {
    "id": "def-forcat",
    "q": "Defineix: Un canvi forçat",
    "qu": "Дай визначення: Вимушена зміна",
    "answer": "És un canvi que passa quan un objecte rep energia.",
    "answerUk": "Це зміна, що відбувається, коли предмет отримує енергію.",
    "points": [
      [
        "L’objecte rep energia per canviar",
        "Предмет отримує енергію для зміни"
      ]
    ]
  },
  {
    "id": "def-espontani",
    "q": "Defineix: Un canvi espontani",
    "qu": "Дай визначення: Самовільна зміна",
    "answer": "És un canvi que utilitza l’energia que l’objecte ja té.",
    "answerUk": "Це зміна, яка використовує енергію, яку предмет уже має.",
    "points": [
      [
        "Utilitza l’energia que ja té",
        "Використовує вже наявну енергію"
      ]
    ]
  },
  {
    "id": "def-mecanica",
    "q": "Defineix: Energia mecànica",
    "qu": "Дай визначення: Механічна енергія",
    "answer": "És l’energia del moviment i de la posició.",
    "answerUk": "Це енергія руху та положення.",
    "points": [
      [
        "Moviment i posició",
        "Рух і положення"
      ]
    ]
  },
  {
    "id": "def-termica",
    "q": "Defineix: Energia tèrmica",
    "qu": "Дай визначення: Теплова енергія",
    "answer": "Està relacionada amb la temperatura dels objectes.",
    "answerUk": "Вона пов’язана з температурою предметів.",
    "points": [
      [
        "Relacionada amb la temperatura",
        "Пов’язана з температурою"
      ]
    ]
  },
  {
    "id": "def-sonora",
    "q": "Defineix: Energia sonora",
    "qu": "Дай визначення: Звукова енергія",
    "answer": "És l’energia associada al so.",
    "answerUk": "Це енергія, пов’язана зі звуком.",
    "points": [
      [
        "Associada al so",
        "Пов’язана зі звуком"
      ]
    ]
  },
  {
    "id": "def-luminica",
    "q": "Defineix: Energia lumínica",
    "qu": "Дай визначення: Світлова енергія",
    "answer": "És l’energia associada a la llum.",
    "answerUk": "Це енергія, пов’язана зі світлом.",
    "points": [
      [
        "Associada a la llum",
        "Пов’язана зі світлом"
      ]
    ]
  },
  {
    "id": "def-quimica",
    "q": "Defineix: Energia química",
    "qu": "Дай визначення: Хімічна енергія",
    "answer": "És l’energia emmagatzemada en els materials i les substàncies.",
    "answerUk": "Це енергія, запасена в матеріалах і речовинах.",
    "points": [
      [
        "Emmagatzemada en materials o substàncies",
        "Запасена в матеріалах або речовинах"
      ]
    ]
  },
  {
    "id": "def-nuclear",
    "q": "Defineix: Energia nuclear",
    "qu": "Дай визначення: Ядерна енергія",
    "answer": "És l’energia que hi ha al nucli dels àtoms.",
    "answerUk": "Це енергія, яка міститься в ядрах атомів.",
    "points": [
      [
        "Al nucli dels àtoms",
        "У ядрах атомів"
      ]
    ]
  },
  {
    "id": "def-electrica",
    "q": "Defineix: Energia elèctrica",
    "qu": "Дай визначення: Електрична енергія",
    "answer": "És l’energia associada a l’electricitat.",
    "answerUk": "Це енергія, пов’язана з електрикою.",
    "points": [
      [
        "Associada a l’electricitat",
        "Пов’язана з електрикою"
      ]
    ]
  },
  {
    "id": "def-magnetica",
    "q": "Defineix: Energia magnètica",
    "qu": "Дай визначення: Магнітна енергія",
    "answer": "És l’energia associada al magnetisme.",
    "answerUk": "Це енергія, пов’язана з магнетизмом.",
    "points": [
      [
        "Associada al magnetisme",
        "Пов’язана з магнетизмом"
      ]
    ]
  },
  {
    "id": "def-conservacio",
    "q": "Defineix: La conservació de l’energia",
    "qu": "Дай визначення: Збереження енергії",
    "answer": "L’energia no es crea ni es destrueix; la quantitat total es conserva.",
    "answerUk": "Енергія не виникає з нічого й не знищується; її загальна кількість зберігається.",
    "points": [
      [
        "No es crea ni es destrueix",
        "Не виникає з нічого й не знищується"
      ],
      [
        "La quantitat total es conserva",
        "Загальна кількість зберігається"
      ]
    ]
  },
  {
    "id": "def-transformacio",
    "q": "Defineix: La transformació de l’energia",
    "qu": "Дай визначення: Перетворення енергії",
    "answer": "És quan l’energia canvia de forma.",
    "answerUk": "Це коли енергія змінює форму.",
    "points": [
      [
        "Canvi de forma d’energia",
        "Зміна форми енергії"
      ]
    ]
  },
  {
    "id": "def-transferencia",
    "q": "Defineix: La transferència d’energia",
    "qu": "Дай визначення: Передавання енергії",
    "answer": "És quan l’energia passa d’un objecte a un altre.",
    "answerUk": "Це коли енергія переходить від одного предмета до іншого.",
    "points": [
      [
        "Passa d’un objecte a un altre",
        "Переходить від одного предмета до іншого"
      ]
    ]
  },
  {
    "id": "def-transport",
    "q": "Defineix: El transport d’energia",
    "qu": "Дай визначення: Перенесення енергії",
    "answer": "És quan l’energia passa d’un lloc a un altre.",
    "answerUk": "Це коли енергія переходить з одного місця в інше.",
    "points": [
      [
        "Passa d’un lloc a un altre",
        "Переходить з одного місця в інше"
      ]
    ]
  },
  {
    "id": "def-degradacio",
    "q": "Defineix: La degradació de l’energia",
    "qu": "Дай визначення: Деградація енергії",
    "answer": "És quan l’energia es torna menys útil, però no desapareix.",
    "answerUk": "Це коли енергія стає менш придатною для використання, але не зникає.",
    "points": [
      [
        "L’energia és menys útil",
        "Енергія менш придатна для використання"
      ],
      [
        "No desapareix",
        "Вона не зникає"
      ]
    ]
  }
];
