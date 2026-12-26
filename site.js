'use strict';
const old='https://yihanphoto.netlify.app';
const labels={
fr:{home:'Accueil',personal:'Personnel',work:'Commandes',films:'Films',about:'À propos',hero:'Photographies',intro:'Rituels du quotidien, gestes et formes du vivant.',heading:'Portfolio',selection:'Sélection',view:'Ouvrir la série',back:'Toutes les séries',previous:'Précédente',next:'Suivante',close:'Fermer',archive:'Consulter les pages du site précédent',notef:'Les films restent à transférer. Les liens ci-dessous renvoient à leur page d’origine.',notew:'Photographie d’espaces, d’événements, de portraits et d’expositions. Les galeries de commandes restent à transférer.',practice:'Démarche artistique',bio:'Je suis artiste visuel et photographe, basé en Île-de-France. Entre photographie et installation, j’explore les rituels du quotidien et notre relation au vivant.',bio2:'Je photographie les gestes que l’on répète au fil des jours et les changements ténus que le corps perçoit. L’installation me permet ensuite de jouer sur la lumière, les matériaux et la distance à laquelle on regarde une image.',inquiry:'Pour une commande, une collaboration ou une exposition :',where:'Île-de-France',skip:'Aller au contenu'},
en:{home:'Home',personal:'Personal',work:'Commissions',films:'Films',about:'About',hero:'Photographs',intro:'Everyday rituals, gestures and forms of life.',heading:'Portfolio',selection:'Selected work',view:'Open series',back:'All series',previous:'Previous',next:'Next',close:'Close',archive:'View the pages on the previous site',notef:'The films have not yet been migrated. These links lead to their original pages.',notew:'Photography of spaces, events, portraits and exhibitions. The commissioned galleries have yet to be migrated.',practice:'Artist statement',bio:'I am a visual artist and photographer based in the Paris region. Working across photography and installation, I explore everyday rituals and our relationship with the living world.',bio2:'I photograph the gestures we repeat each day and the subtle changes the body notices. Installation lets me work with light, materials and the distance from which we see an image.',inquiry:'For commissions, collaborations or exhibitions:',where:'Paris region, France',skip:'Skip to content'},
zh:{home:'首页',personal:'个人作品',work:'商业委托',films:'影像',about:'关于',hero:'摄影作品',intro:'日常的仪式、身体的动作，以及身边的生命。',heading:'作品索引',selection:'摄影选集',view:'查看系列',back:'返回所有系列',previous:'上一张',next:'下一张',close:'关闭',archive:'查看旧站项目页',notef:'视频尚未迁移。下方链接指向旧站的原项目页。',notew:'拍摄范围包括空间、活动、人像及展览。商业委托图库尚未迁移。',practice:'艺术实践',bio:'我是在法兰西岛工作的视觉艺术家与摄影师。我的实践结合摄影与装置，关注日常生活中的仪式，以及我们与自然的关系。',bio2:'我拍摄日复一日的动作，也记录身体感知到的细微变化。装置让我通过光线、材料和观看距离，探索同一张影像被感知的不同方式。',inquiry:'摄影委托、合作或展览，请联系：',where:'法国 · 法兰西岛',skip:'跳到正文'}
};
const projects={
 ...{"plants-1":{"name":["Végétal I","Plant Life I","植物之 I"],"ids":["plants-1-01","plants-1-02","plants-1-03","plants-1-04","plants-1-05","plants-1-06","plants-1-07","plants-1-08","plants-1-09"],"desc":null},"plants-2":{"name":["Végétal II","Plant Life II","植物之 II"],"ids":["plants-2-01","plants-2-02","plants-2-03","plants-2-04","plants-2-05","plants-2-06"],"desc":null},"plants-3":{"name":["Végétal III","Plant Life III","植物之 III"],"ids":["plants-3-01","plants-3-02","plants-3-03","plants-3-04","plants-3-05","plants-3-06","plants-3-07"],"desc":null},"daily-poems":{"name":["Poèmes du quotidien","Everyday Poems","生活随笔的诗"],"ids":["daily-poems-01","daily-poems-02","daily-poems-03","daily-poems-04","daily-poems-05","daily-poems-06","daily-poems-07"],"desc":null},"about-light":{"name":["Tout ce qui tient à la lumière","All About Light","和光有关的一切"],"ids":["about-light-01","about-light-03","about-light-04","about-light-05","about-light-added-01"],"desc":null},"about-people":{"name":["Tout ce qui tient à l’humain","All About People","和人类有关的一切"],"ids":["about-people-01","about-people-02","about-people-03","about-people-04","about-people-05"],"desc":null},"churches-1":{"name":["Églises I","Churches I","教堂之 I"],"ids":["churches-1-01","churches-1-02","churches-1-03","churches-1-04","churches-1-05","churches-1-06","churches-1-07","churches-1-08","churches-1-09"],"desc":null},"churches-2":{"name":["Églises II","Churches II","教堂之 II"],"ids":["churches-2-01","churches-2-02","churches-2-03","churches-2-04","churches-2-05","churches-2-06","churches-2-07","churches-2-08","churches-2-09"],"desc":null},"lyon-museum":{"name":["Musée à Lyon","Museum in Lyon","LYON博物馆"],"ids":["lyon-202612-new-01","lyon-202612-new-02","lyon-202612-new-03","lyon-202612-new-04","lyon-202612-new-05","lyon-202612-new-06","lyon-202612-new-07","lyon-202612-new-08","lyon-202612-new-09","lyon-202612-new-10","lyon-202612-new-11","lyon-202612-new-12","lyon-202612-new-13","lyon-202612-new-14"],"desc":null},"volcano":{"name":["Volcan","Volcano","火山"],"ids":["volcano-01","volcano-02","volcano-03","volcano-04","volcano-05","volcano-06"],"desc":null},"black-sand":{"name":["Plage de sable noir","Black Sand Beach","黑沙滩"],"ids":["black-sand-01","black-sand-02","black-sand-03","black-sand-04","black-sand-05","black-sand-06","black-sand-07","black-sand-08","black-sand-09","black-sand-10","black-sand-11","black-sand-12","black-sand-13","black-sand-14","black-sand-15"],"desc":null}},

rituals:{name:['Gestes du quotidien','Everyday gestures','日常的动作'],ids:[24,22,23,28,33,27],desc:['Des gestes familiers, à table et ailleurs.','Familiar gestures, at the table and elsewhere.','餐桌内外，熟悉的动作。']},
leaves:{name:['Feuilles','Leaves','叶片'],ids:[9,8,10,12,14,16,20],desc:['Textures et lignes du végétal.','Textures and lines of plant life.','植物的纹理与线条。']},
landscapes:{name:['Lisières','Edges','边缘'],ids:[2,3,4,5,1,19,26,34],desc:['Des lisières, entre lieux habités et paysages.','Places where inhabited spaces meet landscapes.','日常空间与自然相接的地方。']}
};
const alt={...{"plants-1-01":["Végétal I · photographie 1","Plant Life I · photograph 1","植物之 I · 照片 1"],"plants-1-02":["Végétal I · photographie 2","Plant Life I · photograph 2","植物之 I · 照片 2"],"plants-1-03":["Végétal I · photographie 3","Plant Life I · photograph 3","植物之 I · 照片 3"],"plants-1-04":["Végétal I · photographie 4","Plant Life I · photograph 4","植物之 I · 照片 4"],"plants-1-05":["Végétal I · photographie 5","Plant Life I · photograph 5","植物之 I · 照片 5"],"plants-1-06":["Végétal I · photographie 6","Plant Life I · photograph 6","植物之 I · 照片 6"],"plants-1-07":["Végétal I · photographie 7","Plant Life I · photograph 7","植物之 I · 照片 7"],"plants-1-08":["Végétal I · photographie 8","Plant Life I · photograph 8","植物之 I · 照片 8"],"plants-1-09":["Végétal I · photographie 9","Plant Life I · photograph 9","植物之 I · 照片 9"],"plants-2-01":["Végétal II · photographie 1","Plant Life II · photograph 1","植物之 II · 照片 1"],"plants-2-02":["Végétal II · photographie 2","Plant Life II · photograph 2","植物之 II · 照片 2"],"plants-2-03":["Végétal II · photographie 3","Plant Life II · photograph 3","植物之 II · 照片 3"],"plants-2-04":["Végétal II · photographie 4","Plant Life II · photograph 4","植物之 II · 照片 4"],"plants-2-05":["Végétal II · photographie 5","Plant Life II · photograph 5","植物之 II · 照片 5"],"plants-2-06":["Végétal II · photographie 6","Plant Life II · photograph 6","植物之 II · 照片 6"],"plants-3-01":["Végétal III · photographie 1","Plant Life III · photograph 1","植物之 III · 照片 1"],"plants-3-02":["Végétal III · photographie 2","Plant Life III · photograph 2","植物之 III · 照片 2"],"plants-3-03":["Végétal III · photographie 3","Plant Life III · photograph 3","植物之 III · 照片 3"],"plants-3-04":["Végétal III · photographie 4","Plant Life III · photograph 4","植物之 III · 照片 4"],"plants-3-05":["Végétal III · photographie 5","Plant Life III · photograph 5","植物之 III · 照片 5"],"plants-3-06":["Végétal III · photographie 6","Plant Life III · photograph 6","植物之 III · 照片 6"],"plants-3-07":["Végétal III · photographie 7","Plant Life III · photograph 7","植物之 III · 照片 7"],"daily-poems-01":["Poèmes du quotidien · photographie 1","Everyday Poems · photograph 1","生活随笔的诗 · 照片 1"],"daily-poems-02":["Poèmes du quotidien · photographie 2","Everyday Poems · photograph 2","生活随笔的诗 · 照片 2"],"daily-poems-03":["Poèmes du quotidien · photographie 3","Everyday Poems · photograph 3","生活随笔的诗 · 照片 3"],"daily-poems-04":["Poèmes du quotidien · photographie 4","Everyday Poems · photograph 4","生活随笔的诗 · 照片 4"],"daily-poems-05":["Poèmes du quotidien · photographie 5","Everyday Poems · photograph 5","生活随笔的诗 · 照片 5"],"daily-poems-06":["Poèmes du quotidien · photographie 6","Everyday Poems · photograph 6","生活随笔的诗 · 照片 6"],"daily-poems-07":["Poèmes du quotidien · photographie 7","Everyday Poems · photograph 7","生活随笔的诗 · 照片 7"],"about-light-01":["Tout ce qui tient à la lumière · photographie 1","All About Light · photograph 1","和光有关的一切 · 照片 1"],"about-light-02":["Tout ce qui tient à la lumière · photographie 2","All About Light · photograph 2","和光有关的一切 · 照片 2"],"about-light-03":["Tout ce qui tient à la lumière · photographie 3","All About Light · photograph 3","和光有关的一切 · 照片 3"],"about-light-04":["Tout ce qui tient à la lumière · photographie 4","All About Light · photograph 4","和光有关的一切 · 照片 4"],"about-light-05":["Tout ce qui tient à la lumière · photographie 5","All About Light · photograph 5","和光有关的一切 · 照片 5"],"about-people-01":["Tout ce qui tient à l’humain · photographie 1","All About People · photograph 1","和人类有关的一切 · 照片 1"],"about-people-02":["Tout ce qui tient à l’humain · photographie 2","All About People · photograph 2","和人类有关的一切 · 照片 2"],"about-people-03":["Tout ce qui tient à l’humain · photographie 3","All About People · photograph 3","和人类有关的一切 · 照片 3"],"about-people-04":["Tout ce qui tient à l’humain · photographie 4","All About People · photograph 4","和人类有关的一切 · 照片 4"],"about-people-05":["Tout ce qui tient à l’humain · photographie 5","All About People · photograph 5","和人类有关的一切 · 照片 5"],"churches-1-01":["Églises I · photographie 1","Churches I · photograph 1","教堂之 I · 照片 1"],"churches-1-02":["Églises I · photographie 2","Churches I · photograph 2","教堂之 I · 照片 2"],"churches-1-03":["Églises I · photographie 3","Churches I · photograph 3","教堂之 I · 照片 3"],"churches-1-04":["Églises I · photographie 4","Churches I · photograph 4","教堂之 I · 照片 4"],"churches-1-05":["Églises I · photographie 5","Churches I · photograph 5","教堂之 I · 照片 5"],"churches-1-06":["Églises I · photographie 6","Churches I · photograph 6","教堂之 I · 照片 6"],"churches-1-07":["Églises I · photographie 7","Churches I · photograph 7","教堂之 I · 照片 7"],"churches-1-08":["Églises I · photographie 8","Churches I · photograph 8","教堂之 I · 照片 8"],"churches-1-09":["Églises I · photographie 9","Churches I · photograph 9","教堂之 I · 照片 9"],"churches-2-01":["Églises II · photographie 1","Churches II · photograph 1","教堂之 II · 照片 1"],"churches-2-02":["Églises II · photographie 2","Churches II · photograph 2","教堂之 II · 照片 2"],"churches-2-03":["Églises II · photographie 3","Churches II · photograph 3","教堂之 II · 照片 3"],"churches-2-04":["Églises II · photographie 4","Churches II · photograph 4","教堂之 II · 照片 4"],"churches-2-05":["Églises II · photographie 5","Churches II · photograph 5","教堂之 II · 照片 5"],"churches-2-06":["Églises II · photographie 6","Churches II · photograph 6","教堂之 II · 照片 6"],"churches-2-07":["Églises II · photographie 7","Churches II · photograph 7","教堂之 II · 照片 7"],"churches-2-08":["Églises II · photographie 8","Churches II · photograph 8","教堂之 II · 照片 8"],"churches-2-09":["Églises II · photographie 9","Churches II · photograph 9","教堂之 II · 照片 9"],"lyon-museum-01":["Musée à Lyon · photographie 1","Museum in Lyon · photograph 1","LYON博物馆 · 照片 1"],"lyon-museum-02":["Musée à Lyon · photographie 2","Museum in Lyon · photograph 2","LYON博物馆 · 照片 2"],"lyon-museum-03":["Musée à Lyon · photographie 3","Museum in Lyon · photograph 3","LYON博物馆 · 照片 3"],"lyon-museum-04":["Musée à Lyon · photographie 4","Museum in Lyon · photograph 4","LYON博物馆 · 照片 4"],"lyon-museum-05":["Musée à Lyon · photographie 5","Museum in Lyon · photograph 5","LYON博物馆 · 照片 5"],"lyon-museum-06":["Musée à Lyon · photographie 6","Museum in Lyon · photograph 6","LYON博物馆 · 照片 6"],"lyon-museum-07":["Musée à Lyon · photographie 7","Museum in Lyon · photograph 7","LYON博物馆 · 照片 7"],"lyon-museum-08":["Musée à Lyon · photographie 8","Museum in Lyon · photograph 8","LYON博物馆 · 照片 8"],"lyon-museum-09":["Musée à Lyon · photographie 9","Museum in Lyon · photograph 9","LYON博物馆 · 照片 9"],"volcano-01":["Volcan · photographie 1","Volcano · photograph 1","火山 · 照片 1"],"volcano-02":["Volcan · photographie 2","Volcano · photograph 2","火山 · 照片 2"],"volcano-03":["Volcan · photographie 3","Volcano · photograph 3","火山 · 照片 3"],"volcano-04":["Volcan · photographie 4","Volcano · photograph 4","火山 · 照片 4"],"volcano-05":["Volcan · photographie 5","Volcano · photograph 5","火山 · 照片 5"],"volcano-06":["Volcan · photographie 6","Volcano · photograph 6","火山 · 照片 6"],"black-sand-01":["Plage de sable noir · photographie 1","Black Sand Beach · photograph 1","黑沙滩 · 照片 1"],"black-sand-02":["Plage de sable noir · photographie 2","Black Sand Beach · photograph 2","黑沙滩 · 照片 2"],"black-sand-03":["Plage de sable noir · photographie 3","Black Sand Beach · photograph 3","黑沙滩 · 照片 3"],"black-sand-04":["Plage de sable noir · photographie 4","Black Sand Beach · photograph 4","黑沙滩 · 照片 4"],"black-sand-05":["Plage de sable noir · photographie 5","Black Sand Beach · photograph 5","黑沙滩 · 照片 5"],"black-sand-06":["Plage de sable noir · photographie 6","Black Sand Beach · photograph 6","黑沙滩 · 照片 6"],"black-sand-07":["Plage de sable noir · photographie 7","Black Sand Beach · photograph 7","黑沙滩 · 照片 7"],"black-sand-08":["Plage de sable noir · photographie 8","Black Sand Beach · photograph 8","黑沙滩 · 照片 8"],"black-sand-09":["Plage de sable noir · photographie 9","Black Sand Beach · photograph 9","黑沙滩 · 照片 9"],"black-sand-10":["Plage de sable noir · photographie 10","Black Sand Beach · photograph 10","黑沙滩 · 照片 10"],"black-sand-11":["Plage de sable noir · photographie 11","Black Sand Beach · photograph 11","黑沙滩 · 照片 11"],"black-sand-12":["Plage de sable noir · photographie 12","Black Sand Beach · photograph 12","黑沙滩 · 照片 12"],"black-sand-13":["Plage de sable noir · photographie 13","Black Sand Beach · photograph 13","黑沙滩 · 照片 13"],"black-sand-14":["Plage de sable noir · photographie 14","Black Sand Beach · photograph 14","黑沙滩 · 照片 14"],"black-sand-15":["Plage de sable noir · photographie 15","Black Sand Beach · photograph 15","黑沙滩 · 照片 15"]},1:['Personne assise dans un sous-bois','Person sitting in a wooded area','坐在林间的人'],2:['Grille entre les feuilles','A gate framed by leaves','树叶之间的铁门'],3:['Racines couvertes de mousse','Moss-covered roots','覆满苔藓的树根'],4:['Arbres penchés au-dessus de l’eau','Trees leaning over the water','水面上方的树木'],5:['Ligne rouge dans un paysage sombre','A red line in a dark landscape','昏暗风景中的一抹红'],8:['Nervures d’une feuille en gros plan','Close-up of leaf veins','叶脉特写'],9:['Feuille sombre aux plis rayonnants','A dark leaf with radiating folds','向外展开褶皱的深色叶片'],10:['Grande nervure sur une feuille verte','A prominent vein on a green leaf','绿叶的主叶脉'],12:['Feuillage dense','Dense foliage','密集的叶片'],14:['Palme arquée','An arching palm frond','弯曲的棕榈叶'],16:['Pomme de pin suspendue','A hanging pine cone','悬垂的松果'],19:['Silhouette près de la mer au crépuscule','Silhouette by the sea at dusk','黄昏海边的人影'],20:['Texture végétale ajourée','Openwork plant texture','镂空般的植物纹理'],22:['Personne et chat vus de près','Close view of a person and cat','人与猫的近景'],23:['Figue ouverte','A cut fig','切开的无花果'],24:['Personnes attablées dans une cuisine rouge','People around a table in a red kitchen','在红色厨房中围桌而坐的人'],26:['Reflet sombre dans l’eau','A dark reflection in water','水中暗色倒影'],27:['Profil en lumière rasante','A profile in low light','暗处受光的侧脸'],28:['Mains autour d’un verre','Hands holding a glass','握着玻璃杯的手'],33:['Deux mains autour d’un petit objet','Two hands around a small object','拿着小物件的双手'],34:['Personnes au bord d’un bassin et sur une pelouse','People by a pool and on a lawn','水池边和草地上的人群']};
const commissioned={"space":{"title":["Espaces et installations","Spaces & installations","空间与装置"],"ids":["commission-space-01","commission-space-02","commission-space-03","commission-space-04","commission-space-05","commission-space-06","commission-space-07","commission-space-08","commission-space-09","commission-space-10","commission-space-11","commission-space-12","commission-space-13","commission-space-14","commission-space-15"]},"1-4":{"title":["Événements","Events","活动"],"ids":["commission-1-4-19","commission-1-4-01","commission-1-4-02","commission-1-4-03","commission-1-4-04","commission-1-4-05","commission-1-4-06","commission-1-4-07","commission-1-4-08","commission-1-4-09","commission-1-4-17","commission-1-4-18","commission-events-new-01","commission-events-new-02","commission-events-new-03","commission-events-new-04"]},"portrait-1":{"title":["Portraits","Portraits","人像"],"ids":["commission-portrait-1-19","commission-portrait-1-07","commission-1-4-13","commission-portrait-1-37","commission-portrait-1-01","commission-portrait-1-08","commission-portrait-1-13","commission-portrait-1-15","commission-portrait-1-03","commission-portrait-1-04","commission-portrait-1-10","commission-portrait-1-11","commission-portrait-1-14","commission-portrait-1-21","commission-portrait-1-22","commission-portrait-1-24","commission-portrait-1-25","commission-portrait-1-26","commission-portrait-1-27","commission-portrait-1-28","commission-1-4-11","commission-1-4-12","commission-1-4-14","commission-1-4-15","commission-1-4-16"]},"brand":{"title":["Marques","Brands","品牌"],"ids":["commission-brand-01","commission-brand-02","commission-brand-04","commission-brand-05","commission-brand-06","commission-brand-07","commission-brand-08","commission-brand-10","commission-brand-12","commission-brand-14"]},"4":{"title":["Expositions","Exhibitions","展览"],"ids":["commission-4-01","commission-4-02","commission-4-03","commission-4-04","commission-4-05","commission-4-06","commission-4-07","commission-4-08","commission-4-09","commission-4-10","commission-4-11","commission-4-12","commission-4-13","commission-4-14","commission-exhibition-new-01","commission-exhibition-new-02","commission-exhibition-new-03","commission-exhibition-new-04","commission-exhibition-new-05","commission-exhibition-new-06","commission-exhibition-new-07","commission-exhibition-new-08","commission-exhibition-new-09","commission-exhibition-new-10"]}};
const commissionFilms={"days-with-uncertainty":{"title":["The fin. · Days With Uncertainty","The fin. · Days With Uncertainty","The fin. · Days With Uncertainty"],"poster":"film-days-with-uncertainty"},"haute-couture":{"title":["Haute couture","Haute Couture","高级定制"],"poster":"film-haute-couture"},"la-messe-de-la-farine":{"title":["La Messe de la Farine","The Flour Mass","面的弥散"],"poster":"film-la-messe-de-la-farine"}};
const credits={work:Object.entries(commissioned).map(([id,p])=>[p.title,id]),films:Object.entries(commissionFilms).map(([id,p])=>[p.title,id])};
const commissionsCopy={
 fr:{photos:'Photographie',films:'Films',detail:'Voir le projet sur le site précédent',preview:'Visuel à venir',back:'Toutes les commandes'},
 en:{photos:'Photography',films:'Films',detail:'View project on the previous site',preview:'Cover pending',back:'All commissions'},
 zh:{photos:'摄影',films:'影像',detail:'在旧站查看项目',preview:'封面待补',back:'返回委托拍摄'}
};
const motionLabels={
 fr:['Suspendre le défilement','Reprendre le défilement','Images provisoires'],
 en:['Pause slideshows','Resume slideshows','Temporary images'],
 zh:['暂停轮播','继续轮播','试排图片']
};
const covers=(group,index)=>{
 const id=credits[group][index][1];
 if(group==='films')return '<span class="cover-frame commission-carousel"><img src="photos/'+commissionFilms[id].poster+'.webp" alt="" loading="lazy" decoding="async"></span>';
 const chosen={
  'portrait-1':['commission-portrait-1-37','commission-portrait-1-08','commission-portrait-1-15','commission-portrait-1-19'],
  space:['commission-space-01','commission-space-09','commission-space-12'],
  '4':['commission-exhibition-new-06','commission-exhibition-new-02','commission-4-09'],
  '1-4':['commission-1-4-05','commission-1-4-18','commission-1-4-01']
 }[id];
 const ids=chosen??commissioned[id].ids.slice(0,3), extra=ids.length===4?' four-cover-slides':'';
 // Five covers share a six-second slide cadence, but enter in list order 1.2s apart.
 const phase=Math.max(0,credits[group].length-1-index)*6/credits[group].length;
 const delays=ids.length===4?[0,-18,-12,-6]:[0,-12,-6];
 return '<span class="cover-frame commission-carousel'+extra+'" aria-hidden="true" style="--phase:'+phase.toFixed(1)+'s">'+ids.map((id,i)=>'<img src="'+coverPhotoUrl(id)+'" alt="" loading="lazy" decoding="async" style="--slide-delay:'+(delays[i])+'s">').join('')+'</span>';
};
const commissionGroup=(group)=>{
 const t=commissionsCopy[lang], name=group==='work'?t.photos:t.films;
 return '<section class="commission-group editorial-chapter" data-chapter="'+group+'"><header class="chapter-label"><h2>'+name+'</h2></header><div class="commission-grid">'+credits[group].map(([n,slug],index)=>
 '<figure class="commission-cover" data-type="'+group+'"><a href="#commission/'+group+'/'+slug+'">'+covers(group,index)+'<span class="commission-caption">'+loc(n)+'</span></a></figure>').join('')+'</div></section>';
};
const personalExcerpts=[["churches-1","churches-1-01","churches-1-02"],["plants-2","plants-2-03","plants-2-06"],["about-light","about-light-04","about-light-01"],["plants-3","plants-3-01","plants-3-02"],["daily-poems","daily-poems-01","daily-poems-02"],["about-people","about-people-01","about-people-05"],["churches-2","churches-2-01","churches-2-02"],["lyon-museum","lyon-202612-new-02","lyon-202612-new-12"],["volcano","volcano-01","volcano-02"],["black-sand","black-sand-01","black-sand-02"],["plants-1","plants-1-01","plants-1-02"]];
const photoThumbs=new Set([...Object.values(commissioned).flatMap(p=>p.ids),...Object.values(projects).flatMap(p=>p.ids.filter(id=>typeof id==="string")),"plants-1-01","plants-1-02","plants-1-03","plants-1-04","plants-1-05","plants-1-06","plants-1-07","plants-1-08","plants-1-09","plants-2-01","plants-2-02","plants-2-03","plants-2-04","plants-2-05","plants-2-06","plants-3-01","plants-3-02","plants-3-03","plants-3-04","plants-3-05","plants-3-06","plants-3-07","daily-poems-01","daily-poems-02","daily-poems-03","daily-poems-04","daily-poems-05","daily-poems-06","daily-poems-07","about-light-01","about-light-02","about-light-03","about-light-04","about-light-05","about-people-01","about-people-02","about-people-03","about-people-04","about-people-05","churches-1-01","churches-1-02","churches-1-03","churches-1-04","churches-1-05","churches-1-06","churches-1-07","churches-1-08","churches-1-09","churches-2-01","churches-2-02","churches-2-03","churches-2-04","churches-2-05","churches-2-06","churches-2-07","churches-2-08","churches-2-09","lyon-museum-01","lyon-museum-02","lyon-museum-03","lyon-museum-04","lyon-museum-05","lyon-museum-06","lyon-museum-07","lyon-museum-08","lyon-museum-09","volcano-01","volcano-02","volcano-03","volcano-04","volcano-05","volcano-06","black-sand-01","black-sand-02","black-sand-03","black-sand-04","black-sand-05","black-sand-06","black-sand-07","black-sand-08","black-sand-09","black-sand-10","black-sand-11","black-sand-12","black-sand-13","black-sand-14","black-sand-15"]);
const thumbUrl=id=>id==='plants-2-03'?'photos/thumbs/plants-2-03.webp?orientation=ccw':String(id)==='22'?'photos/thumbs/22-upright.webp':'photos/'+(photoThumbs.has(id)?'thumbs/':'')+id+'.webp';
const qualityPhotos=new Set(["10","12","14","19","2","23","24","26","27","28","3","33","34","4","8","9","about-light-01","about-light-03","about-light-04","about-light-05","about-light-added-01","about-people-01","about-people-02","about-people-03","about-people-04","about-people-05","black-sand-01","black-sand-02","black-sand-03","black-sand-04","black-sand-05","black-sand-06","black-sand-07","black-sand-08","black-sand-09","black-sand-10","black-sand-11","black-sand-12","black-sand-13","black-sand-14","black-sand-15","churches-1-01","churches-1-02","churches-1-03","churches-1-04","churches-1-05","churches-1-06","churches-1-07","churches-1-08","churches-1-09","churches-2-01","churches-2-02","churches-2-03","churches-2-04","churches-2-05","churches-2-06","churches-2-07","churches-2-08","churches-2-09","commission-1-4-01","commission-1-4-02","commission-1-4-03","commission-1-4-04","commission-1-4-05","commission-1-4-06","commission-1-4-07","commission-1-4-08","commission-1-4-09","commission-1-4-11","commission-1-4-12","commission-1-4-13","commission-1-4-14","commission-1-4-15","commission-1-4-16","commission-1-4-17","commission-1-4-18","commission-1-4-19","commission-4-01","commission-4-02","commission-4-03","commission-4-04","commission-4-05","commission-4-06","commission-4-07","commission-4-08","commission-4-09","commission-4-10","commission-4-11","commission-4-12","commission-4-13","commission-4-14","commission-brand-01","commission-brand-02","commission-brand-04","commission-brand-05","commission-brand-06","commission-brand-07","commission-brand-08","commission-brand-10","commission-brand-12","commission-brand-14","commission-events-new-01","commission-events-new-02","commission-events-new-03","commission-events-new-04","commission-exhibition-new-01","commission-exhibition-new-02","commission-exhibition-new-03","commission-exhibition-new-04","commission-exhibition-new-05","commission-exhibition-new-06","commission-exhibition-new-07","commission-exhibition-new-08","commission-exhibition-new-09","commission-exhibition-new-10","commission-portrait-1-01","commission-portrait-1-03","commission-portrait-1-04","commission-portrait-1-07","commission-portrait-1-08","commission-portrait-1-10","commission-portrait-1-11","commission-portrait-1-13","commission-portrait-1-14","commission-portrait-1-15","commission-portrait-1-19","commission-portrait-1-21","commission-portrait-1-22","commission-portrait-1-24","commission-portrait-1-25","commission-portrait-1-26","commission-portrait-1-27","commission-portrait-1-28","commission-portrait-1-37","commission-space-01","commission-space-02","commission-space-03","commission-space-04","commission-space-05","commission-space-06","commission-space-07","commission-space-08","commission-space-09","commission-space-10","commission-space-11","commission-space-12","commission-space-13","commission-space-14","commission-space-15","daily-poems-01","daily-poems-02","daily-poems-03","daily-poems-04","daily-poems-05","daily-poems-06","daily-poems-07","lyon-202612-new-01","lyon-202612-new-02","lyon-202612-new-03","lyon-202612-new-04","lyon-202612-new-05","lyon-202612-new-06","lyon-202612-new-07","lyon-202612-new-08","lyon-202612-new-09","lyon-202612-new-10","lyon-202612-new-11","lyon-202612-new-12","lyon-202612-new-13","lyon-202612-new-14","plants-1-01","plants-1-02","plants-1-03","plants-1-04","plants-1-05","plants-1-06","plants-1-07","plants-1-08","plants-1-09","plants-2-01","plants-2-02","plants-2-03","plants-2-04","plants-2-05","plants-2-06","plants-3-01","plants-3-02","plants-3-03","plants-3-04","plants-3-05","plants-3-06","plants-3-07","volcano-01","volcano-02","volcano-03","volcano-04","volcano-05","volcano-06"]);
const qualityCovers=new Set(["about-light-01","about-light-04","about-people-01","about-people-05","black-sand-01","black-sand-02","churches-1-01","churches-1-02","churches-2-01","churches-2-02","commission-1-4-01","commission-1-4-05","commission-1-4-18","commission-4-07","commission-4-09","commission-4-13","commission-brand-01","commission-brand-02","commission-brand-04","commission-exhibition-new-02","commission-exhibition-new-06","commission-portrait-1-08","commission-portrait-1-15","commission-portrait-1-19","commission-portrait-1-37","commission-space-01","commission-space-09","commission-space-12","daily-poems-01","daily-poems-02","lyon-202612-new-02","lyon-202612-new-12","plants-1-01","plants-1-02","plants-2-03","plants-2-06","plants-3-01","plants-3-02","volcano-01","volcano-02"]);
const fullChromaPhotos=new Set([]);
const mainPhotoUrl=id=>id==='plants-2-03'?'photos/quality/plants-2-03.webp?orientation=ccw':String(id)==='22'?'photos/22-upright.webp':qualityPhotos.has(String(id))?'photos/quality/'+id+(fullChromaPhotos.has(String(id))?'.jpg':'.webp')+'?q=84':'photos/'+id+'.webp';
const coverPhotoUrl=id=>id==='plants-2-03'?'photos/covers/plants-2-03.webp?orientation=ccw':qualityCovers.has(String(id))?'photos/covers/'+id+'.webp?q=84':mainPhotoUrl(id);

const personalPortrait=id=>{const [w,h]=sizes[id]||[];return w<h?' data-orientation="portrait" style="--personal-portrait-ratio:'+w/h+'"':'';};
const personalEdit=()=>'<div class="personal-edit">'+personalExcerpts.map(([key,lead,detail],i)=>
 '<section class="personal-spread" aria-labelledby="personal-'+key+'"><figure class="personal-lead"'+personalPortrait(lead)+'><a class="imagelink" href="#series/'+key+'">'+img(lead,i===0)+'</a><figcaption class="personal-caption" id="personal-'+key+'"><a href="#series/'+key+'">'+loc(projects[key].name)+'</a></figcaption></figure><figure class="personal-detail"'+personalPortrait(detail)+'><a class="imagelink" href="#series/'+key+'">'+img(detail)+'</a></figure></section>').join('')+'</div>';
let lang=new URLSearchParams(location.search).get('lang');
if(!Object.hasOwn(labels,lang))lang='en';
const app=document.querySelector('#app'), menu=document.querySelector('#about-menu');
const details={
fr:{bio:'Biographie',cv:'CV',contact:'Contact',portfolio:'Portfolio',gallery:'Photographies'},
en:{bio:'Biography',cv:'CV',contact:'Contact',portfolio:'Portfolio',gallery:'Photographs'},
zh:{bio:'个人简介',cv:'履历',contact:'联系方式',portfolio:'作品集',gallery:'摄影作品'}
};
const experienceRows=[["2024–2025",["Direction artistique et photographie, L’Appartement (Paris)","Art direction and photography, L’Appartement (Paris)","艺术指导、摄影，L’Appartement（巴黎）"]],["2023",["Graphisme, Waysia (Île-de-France)","Graphic design, Waysia (Île-de-France)","平面设计，Waysia（法兰西岛）"]],[["Depuis 2019","Since 2019","2019 至今"],["Direction artistique et photographie en indépendant","Freelance art direction and photography","自由艺术指导、摄影"]],["2019–2021",["Scénographie et photographie, BLACK DRAMA (Pékin)","Scenography and photography, BLACK DRAMA (Beijing)","场景设计、摄影，BLACK DRAMA（北京）"]],["2017–2019",["Photographie, Rétro-éclairage ART Studio Shooting","Photography, Rétro-éclairage ART Studio Shooting","摄影，Rétro-éclairage ART Studio Shooting"]],["2016",["Photographie, SIXIANGZHE (Pékin)","Photography, SIXIANGZHE (Beijing)","摄影，SIXIANGZHE（北京）"]]];
const educationRows=[["2022–2024",["Mastère DGRI, École de Condé (Paris)","Mastère DGRI, École de Condé (Paris)","DGRI 硕士课程，École de Condé（巴黎）"]],["2021–2022",["Français, AD Education (Paris)","French studies, AD Education (Paris)","法语学习，AD Education（巴黎）"]],["2017–2018",["Communication visuelle, université Dayeh (Taïwan)","Visual communication, Dayeh University (Taiwan)","视觉传达，大叶大学（台湾）"]],["2015–2019",["Licence en communication visuelle, Pékin","Bachelor’s studies in visual communication, Beijing","视觉传达本科，北京"]],["2014–2015",["Formation artistique, SHANG Studio (Pékin)","Art training, SHANG Studio (Beijing)","艺术培训，SHANG Studio（北京）"]]];
const sizes={...{"plants-1-01":[1620,1080],"plants-1-02":[1620,1080],"plants-1-03":[1620,1080],"plants-1-04":[1620,1080],"plants-1-05":[1620,1080],"plants-1-06":[1080,1620],"plants-1-07":[1620,1080],"plants-1-08":[1620,1080],"plants-1-09":[1620,1080],"plants-2-01":[1068,1900],"plants-2-02":[1069,1900],"plants-2-03":[1440,810],"plants-2-04":[810,1440],"plants-2-05":[1069,1900],"plants-2-06":[810,1440],"plants-3-01":[1900,1268],"plants-3-02":[1900,1268],"plants-3-03":[1900,1268],"plants-3-04":[1268,1900],"plants-3-05":[1900,1268],"plants-3-06":[1900,1268],"plants-3-07":[1900,1268],"daily-poems-01":[1900,1900],"daily-poems-02":[1900,1069],"daily-poems-03":[1900,1267],"daily-poems-04":[1900,1267],"daily-poems-05":[1900,1267],"daily-poems-06":[1425,1900],"daily-poems-07":[1425,1900],"about-light-01":[1900,1425],"about-light-02":[1900,1071],"about-light-03":[1900,1425],"about-light-04":[1900,1071],"about-light-05":[1900,1268],"about-people-01":[1900,1425],"about-people-02":[1900,1267],"about-people-03":[1900,1267],"about-people-04":[1425,1900],"about-people-05":[1900,1268],"churches-1-01":[1069,1900],"churches-1-02":[1069,1900],"churches-1-03":[1069,1900],"churches-1-04":[1069,1900],"churches-1-05":[1069,1900],"churches-1-06":[1069,1900],"churches-1-07":[1069,1900],"churches-1-08":[1069,1900],"churches-1-09":[1069,1900],"churches-2-01":[1267,1900],"churches-2-02":[1267,1900],"churches-2-03":[1267,1900],"churches-2-04":[1267,1900],"churches-2-05":[1266,1900],"churches-2-06":[1267,1900],"churches-2-07":[1267,1900],"churches-2-08":[1267,1900],"churches-2-09":[1268,1900],"lyon-museum-01":[1069,1900],"lyon-museum-02":[1069,1900],"lyon-museum-03":[1069,1900],"lyon-museum-04":[1069,1900],"lyon-museum-05":[1069,1900],"lyon-museum-06":[1069,1900],"lyon-museum-07":[1069,1900],"lyon-museum-08":[1069,1900],"lyon-museum-09":[1069,1900],"volcano-01":[1900,1267],"volcano-02":[1900,1069],"volcano-03":[1900,1267],"volcano-04":[1900,1267],"volcano-05":[1900,1267],"volcano-06":[1900,1267],"black-sand-01":[1900,1268],"black-sand-02":[1900,1071],"black-sand-03":[1900,1071],"black-sand-04":[1900,1071],"black-sand-05":[1900,1268],"black-sand-06":[1900,1268],"black-sand-07":[1900,1071],"black-sand-08":[1900,1268],"black-sand-09":[1900,1268],"black-sand-10":[1900,1268],"black-sand-11":[1900,1268],"black-sand-12":[1900,1071],"black-sand-13":[1900,1071],"black-sand-14":[1900,1071],"black-sand-15":[1900,1268]},"8":[1620,1080],"28":[1707,1090],"23":[1800,1351],"19":[1800,908],"24":[1800,1253],"22":[1313,1800],"32":[1703,1090],"20":[1500,1500],"31":[1707,1090],"5":[1066,734],"14":[1620,1080],"10":[1620,1080],"2":[1800,1231],"4":[1800,1233],"33":[894,1500],"34":[1800,1232],"12":[1620,1080],"3":[1066,734],"9":[1620,1080],"26":[1800,1236],"16":[1800,1132],"30":[1280,960],"27":[1800,1152],"1":[1800,1192]};
Object.assign(alt,{"lyon-202612-new-01":["Musée de Lyon · photographie 1","Lyon Museum · photograph 1","LYON博物馆 · 照片 1"],"lyon-202612-new-02":["Musée de Lyon · photographie 2","Lyon Museum · photograph 2","LYON博物馆 · 照片 2"],"lyon-202612-new-03":["Musée de Lyon · photographie 3","Lyon Museum · photograph 3","LYON博物馆 · 照片 3"],"lyon-202612-new-04":["Musée de Lyon · photographie 4","Lyon Museum · photograph 4","LYON博物馆 · 照片 4"],"lyon-202612-new-05":["Musée de Lyon · photographie 5","Lyon Museum · photograph 5","LYON博物馆 · 照片 5"],"lyon-202612-new-06":["Musée de Lyon · photographie 6","Lyon Museum · photograph 6","LYON博物馆 · 照片 6"],"lyon-202612-new-07":["Musée de Lyon · photographie 7","Lyon Museum · photograph 7","LYON博物馆 · 照片 7"],"lyon-202612-new-08":["Musée de Lyon · photographie 8","Lyon Museum · photograph 8","LYON博物馆 · 照片 8"],"lyon-202612-new-09":["Musée de Lyon · photographie 9","Lyon Museum · photograph 9","LYON博物馆 · 照片 9"],"lyon-202612-new-10":["Musée de Lyon · photographie 10","Lyon Museum · photograph 10","LYON博物馆 · 照片 10"],"lyon-202612-new-11":["Musée de Lyon · photographie 11","Lyon Museum · photograph 11","LYON博物馆 · 照片 11"],"lyon-202612-new-12":["Musée de Lyon · photographie 12","Lyon Museum · photograph 12","LYON博物馆 · 照片 12"],"lyon-202612-new-13":["Musée de Lyon · photographie 13","Lyon Museum · photograph 13","LYON博物馆 · 照片 13"],"lyon-202612-new-14":["Musée de Lyon · photographie 14","Lyon Museum · photograph 14","LYON博物馆 · 照片 14"],"about-light-added-01":["Tout sur la lumière · photographie 5","All About Light · photograph 5","和光有关的一切 · 照片 5"]});
Object.assign(sizes,{"lyon-202612-new-01":[2800,1867],"lyon-202612-new-02":[2800,1867],"lyon-202612-new-03":[1867,2800],"lyon-202612-new-04":[1867,2800],"lyon-202612-new-05":[1867,2800],"lyon-202612-new-06":[1867,2800],"lyon-202612-new-07":[1867,2800],"lyon-202612-new-08":[1867,2800],"lyon-202612-new-09":[1867,2800],"lyon-202612-new-10":[1867,2800],"lyon-202612-new-11":[1867,2800],"lyon-202612-new-12":[1867,2800],"lyon-202612-new-13":[1867,2800],"lyon-202612-new-14":[1867,2800],"about-light-added-01":[2800,1867]});
const homepage=[['rituals',24,1],['rituals',28,2],['rituals',23,3],['landscapes',19,4],['rituals',27,7],
 ['landscapes',3,9],['landscapes',2,10],['leaves',9,11],['landscapes',34,12],['landscapes',4,13],['leaves',8,14],['leaves',14,15]];
const block=([key,id,slot],i)=>{const [w,h]=sizes[id];return '<figure class="colour-'+slot+'"><a class="imagelink" href="'+mainPhotoUrl(id)+'" data-home-photo="'+slot+'" aria-haspopup="dialog" aria-label="'+esc(loc(alt[id]))+'"><img src="'+mainPhotoUrl(id)+'" width="'+w+'" height="'+h+'" alt="'+loc(alt[id])+'" '+(i===0?'fetchpriority="high"':i<2?'decoding="async"':'loading="lazy" decoding="async"')+'></a></figure>';};

let galleryState=null;
const loc=x=>x[['fr','en','zh'].indexOf(lang)];
const img=(id,eager=false)=>{const [w,h]=sizes[id]||[];return '<img src="'+coverPhotoUrl(id)+'" '+(w?'width="'+w+'" height="'+h+'" ':'')+'alt="'+esc(loc(alt[id]))+'" '+(eager?'fetchpriority="high"':'loading="lazy" decoding="async"')+'>';};
const link=(route,title,note='')=>'<a class="row" href="#'+route+'">'+title+(note?'<small>'+note+'</small>':'')+'</a>';
const spread=(key,id,side,eager=false)=>'<figure><a class="imagelink" href="#series/'+key+'">'+img(id,eager)+'</a><figcaption class="cap"><a href="#series/'+key+'">'+loc(projects[key].name)+'</a><span>'+side+'</span></figcaption></figure>';
const title=(name,caption='',over='')=>'<div class="intro"><div>'+(over?'<div class="folio">'+over+'</div>':'')+'<h1 tabindex="-1">'+name+'</h1></div>'+(caption?'<aside>'+caption+'</aside>':'')+'</div>';
// References are optional and only supplied when a project has confirmed credits.
const galleryReferences={};
const galleryWords={
 fr:{open:'Afficher la photo',references:'Références',back:'Toutes les photos'},
 en:{open:'Show photo',references:'References',back:'All photos'},
 zh:{open:'查看照片',references:'参考与出处',back:'查看全部照片'}
};
const esc=value=>String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const galleryAlt=(id,name)=>alt[id]?loc(alt[id]):name;
const galleryArrow=(right=false)=>'<svg viewBox="0 0 24 24" width="23" height="23" aria-hidden="true"><path d="'+(right?'M4 12h15m-6-6 6 6-6 6':'M20 12H5m6-6-6 6 6 6')+'"/></svg>';
function renderGallery(route, name, ids, backRoute, backText, note='', first=0){
 const same=galleryState?.route===route;
 galleryState={route,name,ids,index:same?Math.min(galleryState.index,ids.length-1):Math.max(0,Math.min(first,ids.length-1)),backRoute};
 const selected=galleryState.index,l=labels[lang], words=galleryWords[lang];
 const refs=galleryReferences[route.split('/photo/')[0]]||[];
 document.body.dataset.gallery='';
 const [kind,subject]=route.split('/');
 if(kind==='series')document.body.dataset.seriesTone=subject;
 return '<section class="project-gallery" aria-labelledby="gallery-title">'+
  '<header class="gallery-head"><a class="gallery-back" href="#'+backRoute+'">'+galleryArrow()+'<span>'+esc(backText)+'</span></a>'+
  '<h1 id="gallery-title" tabindex="-1">'+esc(name)+'</h1><span class="gallery-count" aria-live="polite">'+(selected+1)+' / '+ids.length+'</span></header>'+
  '<div class="gallery-stage">'+
  '<button class="gallery-step prev" type="button" data-step="-1" aria-label="'+esc(l.previous)+'">'+galleryArrow()+'</button>'+
  '<figure class="gallery-frame"><img class="gallery-photo" src="'+mainPhotoUrl(ids[selected])+'" alt="'+esc(galleryAlt(ids[selected],name))+'" fetchpriority="high"></figure>'+
  '<button class="gallery-step next" type="button" data-step="1" aria-label="'+esc(l.next)+'">'+galleryArrow(true)+'</button></div>'+
  '<div class="gallery-strip" aria-label="'+esc(name)+'">'+ids.map((id,i)=>'<button class="gallery-thumb" type="button" data-gallery-index="'+i+'" aria-label="'+esc(words.open+' '+(i+1))+'" aria-current="'+(i===selected?'true':'false')+'"><img src="'+thumbUrl(id)+'" alt="" loading="lazy" decoding="async"></button>').join('')+'</div>'+
  (note?'<p class="gallery-note">'+esc(note)+'</p>':'')+
  (refs.length?'<aside class="gallery-references"><h2>'+esc(words.references)+'</h2>'+refs.map(ref=>'<p>'+esc(ref)+'</p>').join('')+'</aside>':'')+'</section>';
}
const listScroll=new Map();
function openProjectGallery(route,suffix,name,ids,backRoute,backText,note=''){
 const photo=suffix.match(/^photo\/([1-9]\d{0,3})$/);
 return renderGallery(route,name,ids,backRoute,backText,note,photo?Number(photo[1])-1:0);
}
let galleryGroupTransition=null;
function galleryGroupNodes(){
 return [...app.querySelectorAll('.gallery-head h1,.gallery-count,.gallery-frame,.gallery-strip,.gallery-note,.gallery-references')];
}
function galleryFade(nodes,from,to,duration,fill){
 return nodes.filter(node=>typeof node.animate==='function').map(node=>node.animate([{opacity:from},{opacity:to}],{duration,easing:'ease-in-out',fill}));
}
function galleryPhotoNodes(){
 return [...app.querySelectorAll('.gallery-frame')];
}
async function animateGallerySwap(state,targetId,show,nodes,outMs,inMs){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||typeof Element.prototype.animate!=='function'){show();return;}
 const token={state};
 galleryGroupTransition=token;
 const currentIndex=state.index;
 const stillHere=()=>galleryGroupTransition===token&&galleryState===state&&state.index===currentIndex;
 let outgoing=[];
 try{
  const preload=new Image();
  preload.src=mainPhotoUrl(targetId);
  let timer;
  if(typeof preload.decode==='function'){
   await Promise.race([preload.decode().catch(()=>{}),new Promise(resolve=>{timer=setTimeout(resolve,700);})]);
   clearTimeout(timer);
  }
  if(!stillHere())return;
  outgoing=galleryFade(nodes(),1,0,outMs,'forwards');
  await Promise.allSettled(outgoing.map(a=>a.finished));
  if(!stillHere())return;
  show();
  galleryFade(nodes(),0,1,inMs,'backwards');
 }finally{
  outgoing.forEach(a=>a.cancel());
  if(galleryGroupTransition===token)galleryGroupTransition=null;
 }
}
function crossGalleryGroup(state,url,targetId,stepFocus){
 const show=()=>{
  history.replaceState(history.state,'',url);
  draw(false);
  const focus=stepFocus?app.querySelector('[data-step="'+stepFocus+'"]'):app.querySelector('.gallery-head h1');
  focus?.focus({preventScroll:true});
 };
 return animateGallerySwap(state,targetId,show,galleryGroupNodes,245,455);
}
function stepGallery(delta){
 const state=galleryState;
 if(!state||galleryGroupTransition?.state===state)return;
 const next=state.index+delta;
 const [route,section,slug]=state.route.split('/');
 const isPersonal=route==='series', isCommission=route==='commission'&&section==='work';
 const group=isPersonal?projects:commissioned;
 const ordering=isPersonal?personalExcerpts.map(entry=>entry[0]):isCommission?credits.work.map(([,key])=>key):[];
 const current=ordering.indexOf(isPersonal?section:slug==='3'?'space':slug);
 if(current<0||(next>=0&&next<state.ids.length)){
  selectGallery(next);return;
 }
 const nextKey=ordering[(current+delta+ordering.length)%ordering.length];
 const photo=delta>0?1:group[nextKey].ids.length;
 const url=new URL(location.href);
 url.hash=(isPersonal?'series/':'commission/work/')+nextKey+'/photo/'+photo;
 const stepFocus=document.activeElement?.closest?.('[data-step]')?.dataset.step;
 crossGalleryGroup(state,url,group[nextKey].ids[photo-1],stepFocus);
}
function selectGallery(index){
 const state=galleryState;
 if(!state||!state.ids.length||galleryGroupTransition?.state===state)return;
 index=(index+state.ids.length)%state.ids.length;
 if(index===state.index)return;
 return animateGallerySwap(state,state.ids[index],()=>setGalleryPhoto(state,index),galleryPhotoNodes,105,195);
}
function setGalleryPhoto(state,index){
 state.index=index;
 const id=state.ids[index], im=app.querySelector('.gallery-photo');
 im.alt=galleryAlt(id,state.name); im.src=mainPhotoUrl(id);
 app.querySelector('.gallery-count').textContent=(index+1)+' / '+state.ids.length;
 const thumbs=[...app.querySelectorAll('.gallery-thumb')];
 thumbs.forEach((b,i)=>b.setAttribute('aria-current',String(i===index)));
 const strip=thumbs[index].parentElement, t=thumbs[index].getBoundingClientRect(), r=strip.getBoundingClientRect();
 if(t.left<r.left)strip.scrollLeft+=t.left-r.left-8;
 if(t.right>r.right)strip.scrollLeft+=t.right-r.right+8;
}
function draw(focus=false){
 const l=labels[lang], d=details[lang];
 const route=location.hash.slice(1)||'home';
 const parts=route.split('/');
 const [routePage,key,slug]=parts;
 const page=['about','cv'].includes(routePage)?'bio':routePage;
 const priorList=galleryState?.backRoute;
 const sec=page==='series'?'personal':(page==='commission'||page==='films')?'work':page;
 document.documentElement.lang=lang==='zh'?'zh-Hans':lang;
 document.body.dataset.page=page;
 delete document.body.dataset.gallery;
 delete document.body.dataset.seriesTone;
 document.querySelector('#about-label').textContent=lang==='fr'?'À propos':lang==='zh'?'关于':'About';
 document.querySelector('#about-links').innerHTML=['bio','contact'].map(k=>'<a href="#'+k+'"'+(page===k?' aria-current="page"':'')+'>'+d[k]+'</a>').join('')+'<a class="about-design" href="https://design.wang-yihan.com">'+(lang==='zh'?'设计作品':'Design')+'</a><a aria-disabled="true" style="pointer-events:none" title="'+(lang==='zh'?'建设中':lang==='fr'?'En construction':'Under construction')+'">'+(lang==='zh'?'艺术':'Art')+'</a>';
 document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));
 document.querySelector('#nav').innerHTML=['personal','work'].map(k=>'<a href="#'+k+'"'+(sec===k?' aria-current="page"':'')+'>'+l[k]+'</a>').join('');

 if(page==='series'&&projects[key]){
  const p=projects[key];
  app.innerHTML=openProjectGallery(route,parts.slice(2).join('/'),loc(p.name),p.ids,'personal',l.back,p.desc?loc(p.desc):'');
 }else if(page==='personal'){
  app.innerHTML='<h1 class="sr" tabindex="-1">'+l.personal+'</h1>'+personalEdit();
 }else if(page==='work'||page==='films'){
  app.innerHTML='<h1 class="sr" tabindex="-1">'+l.work+'</h1><div class="commission-index editorial-commissions">'+commissionGroup('work')+commissionGroup('films')+'</div>';
 }else if(page==='commission'){
  const t=commissionsCopy[lang];
  const photo=key==='work'&&commissioned[slug==='3'?'space':slug], film=key==='films'&&commissionFilms[slug];
  if(photo){app.innerHTML=openProjectGallery(route,parts.slice(3).join('/'),loc(photo.title),photo.ids,'work',t.back);}
  else if(film){
   document.body.dataset.gallery='';
   galleryState=null;
   app.innerHTML='<section class="project-gallery"><header class="gallery-head"><a class="gallery-back" href="#work">'+galleryArrow()+'<span>'+esc(t.back)+'</span></a><h1 tabindex="-1">'+esc(loc(film.title))+'</h1><span></span></header><figure class="commission-film"><video controls playsinline preload="metadata" poster="photos/'+film.poster+'.webp" src="films/'+slug+'.mp4" aria-label="'+esc(loc(film.title))+'"></video></figure></section>';
  }
  else app.innerHTML='<h1 class="sr" tabindex="-1">'+l.work+'</h1><div class="commission-index editorial-commissions">'+commissionGroup('work')+commissionGroup('films')+'</div>';
 }else if(page==='bio'){
  const experienceTitle=loc(['Expérience','Experience','经历']);
  const educationTitle=loc(['Formation','Education','教育背景']);
  const timeline=rows=>'<dl class="cv-list">'+rows.map(([year,name])=>'<div><dt>'+esc(Array.isArray(year)?loc(year):year)+'</dt><dd>'+esc(loc(name))+'</dd></div>').join('')+'</dl>';
  app.innerHTML=title(d.bio,loc(['Paris · Pékin','Paris · Beijing','巴黎 · 北京']))+'<section class="bio"><figure class="bio-image">'+img(1,true)+'</figure><div class="bio-copy"><p>'+l.bio+'</p><p>'+l.bio2+'</p></div><section class="bio-cv" aria-labelledby="bio-cv-title"><h2 id="bio-cv-title">'+experienceTitle+'</h2>'+timeline(experienceRows)+'</section><section class="bio-cv bio-education" aria-labelledby="bio-education-title"><h2 id="bio-education-title">'+educationTitle+'</h2>'+timeline(educationRows)+'</section></section>';
 }else if(page==='contact'){
  app.innerHTML=title(d.contact,lang==='zh'?'法国巴黎':'Paris, France')+'<p class="contact">'+l.inquiry+'<br><a class="email" href="mailto:wangart2667@gmail.com">wangart2667@gmail.com</a></p>';
 }else{
  app.innerHTML='<h1 class="sr" tabindex="-1">WANG Yihan · '+d.gallery+'</h1><section class="colour-study" aria-label="'+d.gallery+'">'+homepage.map(block).join('')+'</section><div class="home-end"><button type="button" class="home-top"><svg class="home-top-mark" viewBox="0 0 24 31" width="24" height="31" aria-hidden="true" focusable="false"><path d="M12 28V4M5 11Q9 8 12 4Q15 8 19 11"/></svg><span>'+({fr:'Retour en haut',en:'Back to top',zh:'返回顶部'}[lang])+'</span></button></div>';
 }
 if(!document.body.hasAttribute('data-gallery'))galleryState=null;
 document.title='WANG Yihan · '+(page==='series'&&projects[key]?loc(projects[key].name):(d[page]||l[page])&&page!=='home'?(d[page]||l[page]):l.hero);
 if(page==='commission'&&credits[key]?.find(([,id])=>id===slug)) document.title='WANG Yihan · '+app.querySelector('h1').textContent;
 if(focus){window.scrollTo(0,route===priorList?listScroll.get(route)||0:0);app.querySelector('h1')?.focus({preventScroll:true});}
 refreshTouchTint();
}
function showHomePhoto(trigger){
 const thumb=trigger.querySelector('img');
 const first=thumb.getBoundingClientRect();
 const modal=document.createElement('dialog');
 const scrollY=window.scrollY;
 const tintKey=(touchHome.matches?'--home-touch-tone-':'--home-tone-')+trigger.dataset.homePhoto;
 const tint=getComputedStyle(document.documentElement).getPropertyValue(tintKey).trim()||'#748c60';
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const duration=360,easing='cubic-bezier(.22,.72,.24,1)';
 let opening=[],closing=false;
 modal.className='home-viewer';
 modal.style.setProperty('--home-viewer-tint',tint);
 modal.setAttribute('aria-label',thumb.alt||labels[lang].gallery);
 const close=document.createElement('button');
 close.type='button';
 close.className='home-viewer-close';
 close.setAttribute('aria-label',({zh:'关闭照片',fr:'Fermer la photo',en:'Close photo'})[lang]);
 const mark=document.createElement('span');
 mark.className='home-viewer-close-mark';
 mark.setAttribute('aria-hidden','true');
 mark.textContent='×';
 close.append(mark);
 close.autofocus=true;
 const photo=document.createElement('img');
 photo.src=thumb.currentSrc||trigger.href;
 photo.alt=thumb.alt;
 photo.width=thumb.naturalWidth||thumb.width;
 photo.height=thumb.naturalHeight||thumb.height;
 const offset=(from,to)=>{
  const x=from.left+from.width/2-to.left-to.width/2,y=from.top+from.height/2-to.top-to.height/2;
  return 'translate('+x+'px,'+y+'px) scale('+from.width/Math.max(1,to.width)+','+from.height/Math.max(1,to.height)+')';
 };
 const dismiss=()=>{
  if(closing)return;
  closing=true;
  if(reduce||!photo.animate){modal.close();return;}
  const start=getComputedStyle(photo).transform;
  const startTint=getComputedStyle(modal).backgroundColor;
  opening.forEach(a=>a.cancel());
  const home=thumb.getBoundingClientRect(),large=photo.getBoundingClientRect();
  const exit={duration:280,easing:'cubic-bezier(.4,0,.3,1)',fill:'forwards'};
  const a=photo.animate([{transform:start},{transform:offset(home,large)}],exit);
  modal.animate([{backgroundColor:startTint},{backgroundColor:'transparent'}],exit);
  close.animate([{opacity:1},{opacity:0}],{duration:165,fill:'forwards'});
  a.finished.catch(()=>{}).then(()=>{if(modal.open)modal.close();});
 };
 modal.append(photo,close);
 close.addEventListener('click',dismiss);
 modal.addEventListener('click',e=>{if(e.target===modal)dismiss();});
 modal.addEventListener('cancel',e=>{e.preventDefault();dismiss();});
 modal.addEventListener('close',()=>{
  modal.remove();
  document.documentElement.style.removeProperty('--opened-photo-tint');
  delete document.documentElement.dataset.homeViewer;
  refreshTouchTint();
  trigger.classList.remove('home-photo-viewing');
  trigger.focus({preventScroll:true});
  if(window.scrollY!==scrollY)window.scrollTo({top:scrollY,behavior:'instant'});
 },{once:true});
 document.body.append(modal);
 document.documentElement.style.setProperty('--opened-photo-tint',tint);
 document.documentElement.dataset.homeViewer='';
 modal.showModal();
 if(touchHome.matches){const theme=document.querySelector('#mobile-theme');if(theme)theme.content=tint;}
 trigger.classList.add('home-photo-viewing');
 if(!reduce&&photo.animate){
  const large=photo.getBoundingClientRect();
  const enter={duration,easing};
  opening=[
   photo.animate([{transform:offset(first,large)},{transform:'none'}],enter),
   modal.animate([{backgroundColor:'transparent'},{backgroundColor:tint}],enter),
   close.animate([{opacity:0},{opacity:1}],{duration:200,delay:125,fill:'backwards'})
  ];
 }
}
app.addEventListener('click',e=>{
 const homePhoto=e.target.closest('a[data-home-photo]');
 if(homePhoto&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&e.button===0){
  e.preventDefault();
  showHomePhoto(homePhoto);
  return;
 }
 const tile=e.target.closest('.personal-edit a[href^="#series/"],.commission-index a[href^="#commission/"]');
 if(tile)listScroll.set(document.body.dataset.page==='personal'?'personal':'work',window.scrollY);
 if(e.target.closest('.home-top')){
  const heading=app.querySelector('h1');
  heading?.focus({preventScroll:true});
  window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  return;
 }
 const thumb=e.target.closest('[data-gallery-index]');
 const step=e.target.closest('[data-step]');
 if(thumb)selectGallery(Number(thumb.dataset.galleryIndex));
 if(step&&galleryState)stepGallery(Number(step.dataset.step));
});
document.addEventListener('keydown',e=>{
 if(!galleryState||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.target.closest?.('input,textarea,select,[contenteditable=true]'))return;
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
  e.preventDefault();stepGallery(e.key==='ArrowRight'?1:-1);
 }
});
const languageBar=document.querySelector('#languages');
let langRevision=0, languageMotion=[], aboutIconMotion;
function textNodes(){
 return [...document.querySelectorAll('#nav a,#about-label,#about-links a,#about-links .about-design,#app h1:not(.sr),#app h2,#app p,#app aside,#app .cap a,#app .cap span,#app .back,#app .home-top,#app .row,#app figcaption,#app .commission-caption,#app .cover-note,#app .cv-list dt,#app .cv-list dd')]
  .filter(node=>node.getClientRects().length&&node.textContent.trim());
}
function changeLanguage(next){
 const icon=menu.querySelector('summary .toggle');
 const from=icon.getBoundingClientRect().left;
 aboutIconMotion?.cancel();
 lang=next;
 try{localStorage.setItem('wy-lang',lang)}catch{}
 const url=new URL(location.href);url.searchParams.set('lang',lang);history.replaceState(null,'',url);
 const visibleRoute=location.hash;
 // Reuse loaded gallery images. Only their translated labels change.
 const saved=[...app.querySelectorAll('img')];
 draw();
 const delta=from-icon.getBoundingClientRect().left;
 if(Math.abs(delta)>0.5&&matchMedia('(prefers-reduced-motion:no-preference)').matches&&icon.animate){
  aboutIconMotion=icon.animate([{transform:'translateX('+delta+'px)'},{transform:'translateX(0)'}],
    {duration:420,easing:'cubic-bezier(.22,.72,.24,1)'});
 }
 if(location.hash===visibleRoute)[...app.querySelectorAll('img')].forEach((im,index)=>{
  const original=saved[index];
  if(original?.getAttribute('src')===im.getAttribute('src')){original.alt=im.alt;im.replaceWith(original);}
 });

}
languageBar.addEventListener('click',async e=>{
 const next=e.target.closest('button[data-lang]')?.dataset.lang;
 if(!labels[next])return;
 const revision=++langRevision, route=location.hash;
 languageMotion.forEach(a=>a.cancel());languageMotion=[];
 if(next===lang)return;
 if(!matchMedia('(prefers-reduced-motion:no-preference)').matches||!Element.prototype.animate){changeLanguage(next);return;}
 const fade=(frames,duration)=>textNodes().map(el=>el.animate(frames,{duration,easing:'cubic-bezier(.22,.62,.32,1)',fill:'both'}));
 languageMotion=fade([{opacity:1,translate:'0 0'},{opacity:0,translate:'0 -3px'}],160);
 await Promise.allSettled(languageMotion.map(a=>a.finished));
 if(revision!==langRevision)return;
 languageMotion.forEach(a=>a.cancel());
 changeLanguage(next);
 if(route===location.hash){
  const entering=fade([{opacity:0,translate:'0 4px'},{opacity:1,translate:'0 0'}],310);
  languageMotion=entering;
  await Promise.allSettled(entering.map(a=>a.finished));
  entering.forEach(a=>a.cancel());
  if(revision===langRevision)languageMotion=[];
 }
});

// iOS-compatible disclosure motion: keep the panel in flow during both directions.
const mobileAboutMotion=matchMedia('(max-width:720px) and (prefers-reduced-motion:no-preference)');
const aboutUtility=menu.closest('.utility'), aboutSummary=menu.querySelector('summary');
const aboutPanels=[menu.querySelector('#about-links'),languageBar];
let mobileAboutAnimations=[],mobileAboutTarget=null,mobileAboutRevision=0;
function resetMobileAbout(){
 ++mobileAboutRevision;
 mobileAboutAnimations.forEach(a=>a.cancel());mobileAboutAnimations=[];
 mobileAboutTarget=null;delete aboutUtility.dataset.mobileMenuMoving;
 delete aboutUtility.dataset.mobileMenuClosing;
}
function configureMobileAbout(){
 resetMobileAbout();
 if(mobileAboutMotion.matches&&Element.prototype.animate)aboutUtility.dataset.mobileMenuMotion='';
 else delete aboutUtility.dataset.mobileMenuMotion;
}
configureMobileAbout();
mobileAboutMotion.addEventListener('change',configureMobileAbout);
menu.addEventListener('toggle',()=>{if(!menu.open)resetMobileAbout();});
aboutSummary.addEventListener('click',async e=>{
 if(!mobileAboutMotion.matches||!Element.prototype.animate)return;
 e.preventDefault();
 const open=mobileAboutTarget===null?!menu.open:!mobileAboutTarget;
 const wasOpen=menu.open;
 const from=aboutPanels.map(el=>wasOpen?{height:el.getBoundingClientRect().height,opacity:Number(getComputedStyle(el).opacity)}:{height:0,opacity:0});
 resetMobileAbout();
 const revision=mobileAboutRevision;
 mobileAboutTarget=open;
 if(open)menu.open=true;
 aboutUtility.dataset.mobileMenuMoving='';
 if(!open)aboutUtility.dataset.mobileMenuClosing='';
 const heights=aboutPanels.map(el=>el.getBoundingClientRect().height);
 mobileAboutAnimations=aboutPanels.map((el,i)=>el.animate([
  {height:from[i].height+'px',opacity:from[i].opacity,transform:'translateY('+((1-from[i].opacity)*(i===0?8:-8))+'px)'},
  {height:(open?heights[i]:0)+'px',opacity:open?1:0,transform:open?'translateY(0px)':'translateY('+(i===0?8:-8)+'px)'}
 ],{duration:320,easing:'cubic-bezier(.22,.62,.32,1)',fill:'both'}));
 await Promise.allSettled(mobileAboutAnimations.map(a=>a.finished));
 if(revision!==mobileAboutRevision)return;
 if(!open)menu.open=false;
 resetMobileAbout();
});

document.querySelector('.brand').addEventListener('click',()=>{menu.open=false;if(!location.hash||location.hash==='#home')window.scrollTo(0,0);});
document.querySelector('#nav').addEventListener('click',()=>{menu.open=false;});
document.querySelector('#about-links').addEventListener('click',e=>{if(e.target.closest('a'))menu.open=false;});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open&&!document.body.hasAttribute('data-gallery')){menu.open=false;menu.querySelector('summary').focus();}});
const desktopMotion=matchMedia('(min-width:721px) and (prefers-reduced-motion:no-preference)');
let navigationIdle, lastScroll=window.scrollY;
function revealNavigation(){
 window.clearTimeout(navigationIdle);
 document.body.classList.remove('nav-during-scroll');
}
window.addEventListener('scroll',()=>{
 const y=window.scrollY;
 if(y===lastScroll)return;
 lastScroll=y;
 if(!['home','personal','work','films','series','commission'].includes(document.body.dataset.page)||!desktopMotion.matches){revealNavigation();return;}
 document.body.classList.add('nav-during-scroll');
 window.clearTimeout(navigationIdle);
 navigationIdle=window.setTimeout(revealNavigation,1000);
},{passive:true});
document.addEventListener('focusin',e=>{
 if(e.target.closest('.masthead,.utility')&&e.target.matches(':focus-visible'))revealNavigation();
});
desktopMotion.addEventListener('change',revealNavigation);
window.addEventListener('hashchange',revealNavigation);
// Mobile homepage: interpolate between photo-centre anchors while the finger scrolls.
const touchHome=matchMedia('(max-width:720px) and (hover:none) and (pointer:coarse)');
let touchTintFrame=0;
function mixTint(a,b,t){return a.map((v,i)=>Math.round(v+(b[i]-v)*t));}
function anchoredTint(anchors,position){
 if(position<=anchors[0].at)return anchors[0].rgb;
 for(let i=1;i<anchors.length;i++){
  const a=anchors[i-1],b=anchors[i];
  if(position<=b.at){const t=Math.max(0,Math.min(1,(position-a.at)/Math.max(1,b.at-a.at)));return mixTint(a.rgb,b.rgb,t);}
 }
 return anchors[anchors.length-1].rgb;
}
function clearTouchTint(){
 const root=document.documentElement;
 delete root.dataset.mobilePhoto;
 delete root.dataset.mobileScrollTint;
 root.style.removeProperty('--mobile-paper-live');
 root.style.removeProperty('--mobile-ink-live');
 const theme=document.querySelector('#mobile-theme');if(theme)theme.content='#ffffff';
}
function refreshTouchTint(){
 if(touchTintFrame)cancelAnimationFrame(touchTintFrame);
 if(document.documentElement.hasAttribute('data-home-viewer')){touchTintFrame=0;return;}
 if(!touchHome.matches||document.body.dataset.page!=='home'){touchTintFrame=0;clearTouchTint();return;}
 touchTintFrame=requestAnimationFrame(()=>{
  touchTintFrame=0;
  if(!touchHome.matches||document.body.dataset.page!=='home'){clearTouchTint();return;}
  const root=document.documentElement,viewport=window.visualViewport;
  const offset=viewport?.offsetTop||0,height=viewport?.height||window.innerHeight;
  const scroll=Math.max(0,window.scrollY+offset),maxScroll=Math.max(1,root.scrollHeight-height);
  if(scroll<=2){clearTouchTint();return;}
  const style=getComputedStyle(root);
  const parseColor=value=>{const hex=value.trim().replace(/^#/,'');return /^[0-9a-f]{6}$/i.test(hex)?[0,2,4].map(i=>parseInt(hex.slice(i,i+2),16)):[255,255,255]};
  const photos=Array.from(app.querySelectorAll('.colour-study figure a'),(a,i)=>{
   const r=a.getBoundingClientRect(),id=homepage[i]?.[2];
   return {at:Math.max(scroll+r.top+r.height/2-offset-height/2,Math.min(110,maxScroll)),rgb:parseColor(style.getPropertyValue('--home-touch-tone-'+id)),area:r.width*r.height};
  }).filter(p=>p.area>0).sort((a,b)=>a.at-b.at);
  if(!photos.length){clearTouchTint();return;}
  // Two photos sharing a row should not generate conflicting near-identical anchors.
  const groups=[];
  for(const p of photos){
   p.at=Math.min(p.at,maxScroll);
   const last=groups[groups.length-1];
   if(last&&p.at-last.at<height*.12){
    const t=p.area/(last.area+p.area);last.rgb=mixTint(last.rgb,p.rgb,t);last.at=last.at+(p.at-last.at)*t;last.area+=p.area;
   }else groups.push({...p});
  }
  const anchors=[{at:0,rgb:[255,255,255]},...groups];
  const last=anchors[anchors.length-1];
  if(last.at<maxScroll)anchors.push({at:maxScroll,rgb:last.rgb});
  const rgb=anchoredTint(anchors,scroll);
  const paper='#'+rgb.map(v=>v.toString(16).padStart(2,'0')).join('');
  const luminance=rgb.map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}).reduce((n,v,i)=>n+v*[.2126,.7152,.0722][i],0);
  root.dataset.mobileScrollTint='';
  root.style.setProperty('--mobile-paper-live',paper);
  root.style.setProperty('--mobile-ink-live',luminance>.36?'#414141':'#ffffff');
  const theme=document.querySelector('#mobile-theme');if(theme&&theme.content!==paper)theme.content=paper;
 });
}
window.addEventListener('scroll',refreshTouchTint,{passive:true});
window.addEventListener('resize',refreshTouchTint,{passive:true});
window.visualViewport?.addEventListener('scroll',refreshTouchTint,{passive:true});
window.visualViewport?.addEventListener('resize',refreshTouchTint,{passive:true});
touchHome.addEventListener('change',refreshTouchTint);
const transitionColour={home:'#b14e48',personal:'#426861',series:'#486d65',work:'#9b6856',commission:'#857063',films:'#857063',bio:'#84837a',cv:'#84837a',contact:'#84837a'};
let currentTransition=null;
window.addEventListener('hashchange',()=>{
 if(!matchMedia('(prefers-reduced-motion:no-preference)').matches){draw(true);return;}
 const next=(location.hash.slice(1)||'home').split('/')[0];
 document.documentElement.style.setProperty('--route-colour',transitionColour[next]||'#7c7774');
 if(document.startViewTransition){
  currentTransition?.skipTransition();
  document.documentElement.classList.add('route-paper');
  const running=document.startViewTransition(()=>draw(true));
  currentTransition=running;
  const clear=()=>{if(currentTransition===running){currentTransition=null;document.documentElement.classList.remove('route-paper');}};
  running.finished.then(clear,clear);
 }else{
  draw(true);
  app.animate?.([{opacity:0,translate:'0 10px'},{opacity:1,translate:'0 0'}],{duration:420,easing:'ease-out'});
 }
});draw();
