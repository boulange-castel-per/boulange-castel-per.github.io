"""Fabrique les pages de techno/ : python3 _outils/pages_techno.py"""
import json,html,re,os
ICI=os.path.dirname(os.path.abspath(__file__))+'/'
D=json.load(open(ICI+'cours.json')); S=json.load(open(ICI+'dossiers.json'))
R=os.environ['SITE_CLAIR'].rstrip('/')+'/' # copie de travail en clair, HORS du dépôt ; puis ferme.py chiffre vers le site
e=lambda t:html.escape(t,quote=True)
T='https://technomitron.aainb.com/'; A=T+'wp-content/uploads/Flash/FlashenHTLM5/'; Y='https://youtu.be/'
CCF1=['S1.1','S1.2','S1.4','S1.8.1','S1.8.3','S2.1.1_BLE','S2.1.1','S2.1.2','S2.1.3','S2.1.4','S2.1.5','S2.1.6','S2.1.7','S2.1.8','S2.1.9','S2.1.10','S3.1.2_P1','S3.1.2_P2','S3.1.3']
# deuxième situation (terminale), définition de l'épreuve E1 : S1.3, S1.5, S1.6, S1.7, S1.8 (entier), S2.2, S2.3, S3.1.4, S3.2, S3.3, S3.4
CCF2=[c for c in S if re.match(r'S1\.[35678](\.|_|$)|S2\.[23](\.|_|$)|S3\.1\.4|S3\.[234](\.|_|$)',c)]
CCF=lambda c:([1] if c in CCF1 else [])+([2] if c in CCF2 else [])
# jeux du site : (dossier/fichier, titre, texte)
CB=('s1-8-3-appellations/controle-boutique.html','Contrôle en boutique','Enquête sur l\'affichage et les appellations')
JEUX={'S1.2':[('s1-2-produits-commercialises/mission-vitrine.html','Mission vitrine','Les produits commercialisés'),CB],'S1.8.3':[('s1-8-3-appellations/un-nom-ca-se-merite.html','Un nom, ça se mérite','Doser le seigle, trier la tradition, écrire les étiquettes'),CB],
'S1.1':[('s1-1-secteurs-acteurs/j-ouvre-ma-boulangerie.html','J\'ouvre ma boulangerie','Secteurs, filière, enquête sur les contrôles')],
'S1.4':[('s1-4-profession-vocabulaire/parle-comme-le-chef.html','Parle comme le chef','Dix mots du pain, gestes, réglages et unités')],
'S2.1.2':[('s2-1-2-eau/mission-eau.html','Mission eau','Le parcours de l\'eau au fournil'),('s2-1-2-eau/journee-fournil.html','Une journée au fournil','L\'eau en situation réelle')],
'S3.1.2_P1':[('s3-1-2-petrissage/commandes-petrin.html','Aux commandes du pétrin','Deux pétrissées à conduire, quatre pâtes à sauver')],
'S2.1.1_BLE':[('s2-1-1-ble-mouture/du-grain-au-sac.html','Du grain au sac','Nommer le grain, remettre la mouture en ordre, moudre au bon poids')],
'S2.1.1':[('s2-1-1-farines/farine-sous-la-loupe.html','La farine sous la loupe','Tester la force et les enzymes, lire les fiches, choisir')],
'S2.1.4':[('s2-1-4-levure/reveille-la-levure.html','Réveille la levure','Régler la température, peser, dépanner')],
'S2.1.5':[('s2-1-5-lait/lait-sous-controle.html','Le lait sous contrôle','Trier le frigo, monter une chantilly, calculer')],
'S2.1.6':[('s2-1-6-matieres-grasses/beurre-au-bon-degre.html','Le beurre au bon degré','Tourer à la bonne température, choisir, dépanner')],
'S2.1.7':[('s2-1-7-oeufs/faire-parler-les-oeufs.html','Fais parler les œufs','Lire le code, tester la fraîcheur, cuire une crème anglaise')],
'S2.1.8':[('s2-1-8-produits-sucrants/chaque-sucre-son-travail.html','À chaque sucre son travail','Reconnaître, tester au four, calculer, dépanner')],
'S2.1.9':[('s2-1-9-cacao-chocolat/chocolat-qui-brille.html','Le chocolat qui brille','Remettre les étapes en ordre, mettre au point, dépanner')],
'S2.1.10':[('s2-1-10-fruits/bon-fruit-bon-moment.html','Le bon fruit au bon moment','Colorier les saisons, contrôler une livraison, calculer')],
'S3.1.3':[('s3-1-3-brioche-levee-feuilletee/tour-parfait.html','Le tour parfait','Réussir deux tours doubles, trouver le bon apprêt, dépanner')],
'S2.1.3':[('s2-1-3-sel/sel-gramme-pres.html','Le sel, au gramme près','Peser juste, observer trois fournées, dépanner')],
'S1.8.1':[('s1-8-1-signes-qualite/bon-signe.html','Le bon signe','Répondre aux clients et vérifier l\'ardoise')],
'S3.1.2_P2':[('s3-1-2-pains/cinq-pains.html','Cinq pains, une matinée','Farines, recettes, étapes, conseils aux clients')],
'S3.2.1':[('s3-2-1-fermentation/le-bon-moment.html','Le bon moment','Tester trois fournées du doigt, accélérer ou freiner, enquêter')],
'S3.2.2':[('s3-2-2-methodes-fermentation/petrir-la-veille.html','Pétrir la veille','Doser une poolish et deux levains, placer le froid, dépanner')],
'S3.3.1':[('s3-3-1-cuissons/aux-commandes-du-four.html','Aux commandes du four','Conduire trois cuissons, reconnaître les coups de lame, dépanner')],
'S3.3.2':[('s3-3-2-apres-cuisson/pain-du-lendemain.html','Le pain du lendemain','Faire ressuer trois fournées, peser, conseiller les clients')]}
# exercices Technomitron relus : (page, titre, remarque)
EXO={
'S1.1':[('lentreprise-et-son-environnement','Les formes d\'entreprise (EI, SARL…)','')],
'S1.3':[('identifier-les-5-sens-en-mots-croises','Les cinq sens, en mots croisés','')],
'S1.4':[('mots-de-la-panification','Les mots de la panification','')],
'S1.6_P1':[('description-dun-petrin','Les parties du pétrin et sa sécurité',''),('le-faconnage-mecanique','Le façonnage mécanique',''),('materiels-de-froid','Les matériels de froid','')],
'S1.6_P2':[('equipements-cuisson','Les fours et la cuisson',''),('identifier-les-modes-de-transmission-de-la-chaleur','Les trois transmissions de la chaleur','')],
'S1.8.3':[('definir-le-pain-de-tradition-francaise','Définir le pain de tradition française','')],
'S1.8.4':[('hygiene-et-tenue-de-travail','Hygiène et tenue de travail','')],
'S2.1.1_BLE':[('le-grain-de-ble-les-3-parties-principales','Les trois parties du grain',''),('testez-vos-connaissances-concernant-le-ble','Du semis à la moisson',''),('les-operations-de-la-mouture-du-ble','Les opérations de la mouture',''),('le-taux-dextraction-menus-deroulants','Le taux d\'extraction','')],
'S2.1.1':[('les-types-de-farine-de-ble','Les types de farine',''),('types-de-farines-et-utilisations','Quelle farine pour quel produit ?',''),('indice-de-chute-dhagberg','L\'indice de chute de Hagberg',''),('controles-de-qualite-des-farines-3','Les contrôles des farines, en memory',''),('les-composants-de-la-farine','Les composants, en mots croisés','')],
'S2.1.2':[('calcul-eau-de-coulage','Calculer l\'eau de coulage',''),('le-taux-dhydratation-de-la-farine','Le taux d\'hydratation',''),('mots-croises-autour-de-leau','L\'eau, en mots croisés','')],
'S2.1.3':[('les-roles-du-sel-en-boulangerie','Les rôles du sel','')],
'S2.1.4':[('la-levure-de-boulangerie','La levure de boulangerie',''),('la-cellule-de-levure','La cellule de levure','')],
'S2.1.5':[('lait-composition-et-commercialisation','Composition et emballages du lait','')],
'S2.1.6':[('mots-croises-autour-du-beurre','Le beurre, en mots croisés','')],
'S2.1.7':[('coupe-schematique-de-loeuf','Les parties de l\'œuf',''),('localiser-des-composants-sur-chaque-partie-de-loeuf','Blanc ou jaune ?','')],
'S2.1.8':[('les-differents-sucres-en-boulangerie-2-2','Reconnaître les sucres',''),('differentes-formes-dutilisation-du-sucre1-2','Quel sucre pour quel produit ?','')],
'S2.3.1':[('identifier-les-effets-de-produits-correcteurs','Les effets des produits correcteurs','')],
'S3.1.2_P1':[('les-etapes-de-la-fabrication-du-pain','Remettre les étapes du pain en ordre',''),('incidence-du-mode-de-petrissage-sur-le-pain','PI, PA ou PVL : l\'effet sur le pain',''),('mots-croises-autour-du-petrissage','Le pétrissage, en mots croisés',''),('connaitre-le-mecanisme-de-la-fermentation-panaire','Le mécanisme de la fermentation',''),('defauts-de-la-pate-pate-jeune','Un défaut : la pâte jeune','')],
'S3.1.3':[('le-tourage-des-croissants','Le tourage des croissants','Ce quiz prend 1 tour simple + 1 tour double. Au lycée, on fait 2 tours doubles.')],
}
ANIM={
'S1.6_P1':[('divisionhydraulique/Diviseusehydraulique.xfl.html','La diviseuse hydraulique'),('bouleuse/M05016_HTML5Canvas.html','La bouleuse à bandes')],
'S1.6_P2':[('rayonnementconvectionconduction/M09110rcc_v1.html','Conduction, convection, rayonnement'),('FoursElectric/FoursElectric-1-.html','Le four électrique'),('FourRecyGaz/FourRecyGaz.html','Le four à recyclage des gaz'),('fourbati/FourChariot.html','Le four à chariot')],
'S2.1.4':[('degradationdessucres/action_levure_glucose.html','L\'action de la levure sur le glucose'),('degradationdessucres/degradation_sucre.html','De l\'amidon aux sucres simples')],
'S3.1.2_P1':[('autolysealveo/autolyse.html','L\'effet de l\'autolyse'),('pointagemasse/Pointagemasse.html','Le pointage en masse'),('AlveoPriseForce/AlveoPriseForce.html','La pâte prend de la force'),('appret-3/M07026_HTML5Canvas.html','Vérifier la fin de l\'apprêt au doigt')],
'S3.1.2_P2':[('dessicationpatecuisson/DessicationPateCuisson.html','La pâte perd son eau au four'),('ressuage/principe_ressuage.html','Le ressuage')],
}
# chapitres S3 : on reprend des exercices et animations déjà relus pour d'autres chapitres
EXO.update({'S3.1.1':[('calcul-eau-de-coulage','Calculer l\'eau de coulage',''),('le-taux-dhydratation-de-la-farine','Le taux d\'hydratation','')],
'S3.2.1':[('connaitre-le-mecanisme-de-la-fermentation-panaire','Le mécanisme de la fermentation','')],
'S3.3.1':[('equipements-cuisson','Les fours et la cuisson',''),('identifier-les-modes-de-transmission-de-la-chaleur','Les trois transmissions de la chaleur','')]})
ANIM.update({'S3.2.1':[('pointagemasse/Pointagemasse.html','Le pointage en masse'),('appret-3/M07026_HTML5Canvas.html','Vérifier la fin de l\'apprêt au doigt'),('degradationdessucres/action_levure_glucose.html','L\'action de la levure sur le glucose')],
'S3.3.1':[('dessicationpatecuisson/DessicationPateCuisson.html','La pâte perd son eau au four'),('rayonnementconvectionconduction/M09110rcc_v1.html','Conduction, convection, rayonnement')],
'S3.3.2':[('ressuage/principe_ressuage.html','Le ressuage')]})
# nos vidéos, rangées dans le dossier du chapitre : (fichier sans extension, titre, durée)
FILM={'S1.8.1':('video_signes_qualite','Les signes de qualité','1 min 54'),'S3.1.2_P2':('video_pains','Les pains','1 min 50'),'S1.1':('video_secteurs_acteurs','Les secteurs et les acteurs','1 min 52'),'S1.4':('video_mots_du_metier','Les mots du métier','1 min 57'),'S1.2':('video_produits_commercialises','Les produits commercialisés','1 min 34'),'S1.8.3':('video_appellations','Les appellations du pain','1 min 18'),
'S2.1.1_BLE':('video_mouture_du_ble','La mouture du blé','1 min 29'),'S2.1.1':('video_farines','Les farines de blé','1 min 33'),'S2.1.2':('video_eau','L\'eau en boulangerie','1 min 21'),
'S3.1.2_P1':('video_petrissage','Le pétrissage','1 min 40'),'S2.1.4':('video_levure','La levure','1 min 36'),'S2.1.3':('video_sel','Le sel','1 min 40'),
'S2.1.5':('video_lait','Le lait','1 min 46'),'S2.1.6':('video_matieres_grasses','Les matières grasses','1 min 49'),'S2.1.7':('video_oeufs','L\'œuf','1 min 54'),'S2.1.8':('video_produits_sucrants','Les produits sucrants','1 min 50'),
'S2.1.9':('video_chocolat','Le chocolat','1 min 52'),'S2.1.10':('video_fruits','Les fruits','1 min 48'),'S3.1.3':('video_brioche_levee_feuilletee','Brioche et pâte levée feuilletée','2 min 02'),
'S3.2.1':('video_fermentation','La fermentation','1 min 45'),'S3.2.2':('video_methodes_fermentation','Les méthodes de fermentation','1 min 58'),
'S3.3.1':('video_cuissons','Les cuissons','2 min 00'),'S3.3.2':('video_apres_cuissons','Les après-cuissons','1 min 56')}
JEUX.setdefault('S3.1.4_P1',[]).insert(0,('s3-1-4-pates/chaque-pate-son-secret.html','Chaque pâte a son secret','Reconnaître six recettes, ajouter les œufs jusqu\'au bec, dépanner'))
JEUX.setdefault('S3.1.4_P2',[]).insert(0,('s3-1-4-cremes/creme-sans-danger.html','La crème sans danger','Cuire trois anglaises à la nappe, nommer les dérivés, dépanner'))
JEUX.setdefault('S3.1.4_P3',[]).insert(0,('s3-1-4-sucre-cuit/au-degre-pres.html','Au degré près','Reconnaître les stades, conduire trois cuissons sans masser'))
FILM['S3.1.4_P1']=('video_pates','Les pâtes de pâtisserie','2 min 05')
FILM['S3.1.4_P2']=('video_cremes','Les crèmes de pâtisserie','2 min 02')
FILM['S3.1.4_P3']=('video_sucre_cuit','Les cuissons du sucre','2 min 02')
JEUX.setdefault('S3.4.1',[]).insert(0,('s3-4-1-conditionnement/bien-emballe.html','Bien emballé, bien gardé','Emballer au bon moment, choisir pour chaque produit, dépanner'))
JEUX.setdefault('S3.4.2',[]).insert(0,('s3-4-2-conservation/garder-ou-jeter.html','Garder ou jeter ?','Ranger la réserve, régler la cellule de froid, trier après une panne'))
FILM['S3.4.1']=('video_conditionnement','Le conditionnement','1 min 56')
FILM['S3.4.2']=('video_conservation','Les moyens de conservation','2 min 04')

JEUX.setdefault('S2.2',[]).insert(0,('s2-2-pai/seau-sous-controle.html','Le seau sous contrôle','Reconnaître les PAI, chauffer un fondant, choisir et dépanner'))
JEUX.setdefault('S2.3.1',[]).insert(0,('s2-3-1-correcteurs/methode-dabord.html','La méthode d\'abord','Respecter la tradition, peser la bonne dose, corriger un pain'))
JEUX.setdefault('S2.3.2',[]).insert(0,('s2-3-2-additifs/ces-fameux-e.html','Ces fameux E','Ranger les additifs, peser la poudre à lever, répondre à une cliente'))
JEUX.setdefault('S2.3.3',[]).insert(0,('s2-3-3-gelatine/ca-va-prendre.html','Ça va prendre','Les cinq gestes, la bonne température, le nombre de feuilles'))
JEUX.setdefault('S2.3.4',[]).insert(0,('s2-3-4-aromes/une-goutte-pas-deux.html','Une goutte, pas deux','Lire une étiquette, compter les gouttes, calculer le prix'))
JEUX.setdefault('S2.3.5',[]).insert(0,('s2-3-5-spiritueux/buffet-sans-surprise.html','Le buffet sans surprise','Choisir l\'alcool, imbiber les babas, informer le client'))
FILM['S2.3.1']=('video_correcteurs','Les correcteurs','1 min 44')
FILM['S2.3.2']=('video_additifs','Les additifs','1 min 58')
FILM['S2.3.3']=('video_gelatine','La gélatine','1 min 54')
FILM['S2.3.4']=('video_aromes','Les arômes','1 min 44')
FILM['S2.3.5']=('video_spiritueux','Les spiritueux','1 min 46')
FILM['S2.2']=('video_pai','Les PAI','2 min 04')
JEUX.setdefault('S1.3',[]).insert(0,('s1-3-approche-sensorielle/trouve-les-mots.html','Trouve les mots','Trier les descripteurs, dessiner une étoile, cuire à la bonne couleur'))
JEUX.setdefault('S1.5',[]).insert(0,('s1-5-locaux-annexes/chaque-chose-a-sa-place.html','Chaque chose à sa place','Placer les zones, repérer six dangers, régler les tables'))
JEUX.setdefault('S1.6_P1',[]).insert(0,('s1-6-equipements-1/deux-cents-croissants.html','200 croissants pour demain','Nommer le pétrin, choisir les machines, passer la pâte au laminoir'))
JEUX.setdefault('S1.6_P2',[]).insert(0,('s1-6-equipements-2/bon-four-bon-outil.html','Bon four, bon outil','Choisir le four, charger l\'échelle, ranger les outils'))
JEUX.setdefault('S1.7',[]).insert(0,('s1-7-documents-travail/enquete-lot-f0412.html','L\'enquête du lot F0412','Contrôler une livraison, changer les quantités, retrouver un lot'))
JEUX.setdefault('S1.8.2',[]).insert(0,('s1-8-2-demarche-qualite/cinq-questions-baguette.html','Cinq questions pour une baguette','Trouver les critères, peser juste, calculer un prix au kilo'))
JEUX.setdefault('S1.8.4',[]).insert(0,('s1-8-4-haccp/zone-rouge.html','Zone rouge','Les sept principes, refroidir à temps, lire un relevé'))
JEUX.setdefault('S1.8.5',[]).insert(0,('s1-8-5-developpement-durable/la-poubelle-maigrit.html','La poubelle maigrit','Prévoir la bonne quantité, classer les invendus, calculer le coût'))
JEUX.setdefault('S1.2',[]).append(('s1-2-produits-commercialises/boite-pour-maman.html','Une boîte pour maman','Petits fours et gâteaux de voyage : trier, emballer, peser, étiqueter'))
JEUX.setdefault('S3.1.2_P2',[]).append(('s3-1-2-pains/tour-de-france-des-pains.html','Le tour de France des pains','Reconnaître dix pains régionaux et les livrer dans leur région'))
FILM['S1.3']=('video_sensorielle','L\'approche sensorielle','1 min 48')
FILM['S1.5']=('video_locaux','Les locaux et annexes','2 min 00')
FILM['S1.6_P1']=('video_equipements1','Les équipements, partie 1','1 min 57')
FILM['S1.6_P2']=('video_equipements2','Les équipements, partie 2','1 min 55')
FILM['S1.7']=('video_documents','Les documents de travail','1 min 56')
FILM['S1.8.2']=('video_qualite','La démarche qualité','1 min 54')
FILM['S1.8.4']=('video_haccp','La démarche HACCP','1 min 56')
FILM['S1.8.5']=('video_durable','Le développement durable','1 min 54')
JEUX.setdefault('S3.1.1',[]).insert(0,('s3-1-1-calculs/commande-de-la-cantine.html','La commande de la cantine','Calculer la pâte, trouver le coefficient, régler l\'eau'))
JEUX.setdefault('S3.5',[]).insert(0,('s3-5-vente/client-suivant.html','Client suivant !','Argumenter, corriger la vitrine, rendre la monnaie, conseiller'))
FILM['S3.1.1']=('video_calculs','Les calculs professionnels','1 min 53')
FILM['S3.5']=('video_vente','Vendre ses produits','1 min 58')
VID={
'S2.1.1_BLE':[('3s4-V3pMozg','Voyage au cœur d\'un grain de blé (1)','Les Céréales'),('s9nu2JkTYKY','Voyage au cœur d\'un grain de blé (2)','Les Céréales'),('JVzyoMDF9JA','La farine, le moulin, le meunier','Meunerie française'),('gdajFlDZ3B4','Du blé au pain','C\'est pas sorcier')],
'S1.3':[('_ncEGBLIOmA','Comment choisir une bonne baguette ?','Le Monde de Jamy')],
'S2.1.2':[('7z3HEgTAFCY','Calculer la température de base','Boulangerie Pas à pas')],
'S3.1.1':[('7z3HEgTAFCY','Calculer la température de base','Boulangerie Pas à pas')],
'S2.1.5':[('ep_JWc1swYY','Le lait en France','Syndilait')],
}
NAV={'S1.6_P1':'S1.6','S1.6_P2':'S1.6','S2.1.1_BLE':'S2.1.1','S3.1.2_P1':'S3.1.2','S3.1.2_P2':'S3.1.2','S3.1.4_P1':'S3.1.4','S3.1.4_P2':'S3.1.4','S3.1.4_P3':'S3.1.4'}
TIT={'S1.6_P1':'Les équipements, partie 1','S1.6_P2':'Les équipements, partie 2','S2.1.1_BLE':'Le blé et sa mouture'}
def tit(c):
    t=html.unescape(D[c]['core']).replace(' — Cours',''); return TIT.get(c) or re.sub(r'^S[\d.]+\s+','',t)
num=lambda c:NAV.get(c,c)
GH='<div class="ghost" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M24 43V12"/><path d="M24 14c-4-1-5-5-5-8 4 1 5 5 5 8zM24 14c4-1 5-5 5-8-4 1-5 5-5 8z"/><path d="M24 22c-5-1-7-5-7-8 5 1 7 5 7 8zM24 22c5-1 7-5 7-8-5 1-7 5-7 8z"/><path d="M24 30c-5-1-7-5-7-8 5 1 7 5 7 8zM24 30c5-1 7-5 7-8-5 1-7 5-7 8z"/></svg></div>'
def page(titre,kick,h1,sous,crumb,corps,up,verrou=True,js=''):
    v=f'<script src="{up}assets/acces.js?v=2" data-classe="techno"></script>' if verrou else ''
    return f'''<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><meta name="robots" content="noindex, nofollow"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(titre)}</title>{v}<link rel="stylesheet" href="{up}assets/site.css?v=2"><link rel="stylesheet" href="{up}assets/techno.css?v=2"></head>
<body><header>{GH}<div class="wrap"><a class="crumb" href="{crumb[0]}">← {crumb[1]}</a><br><div class="kicker">{e(kick)}</div><h1>{e(h1)}</h1><p>{e(sous)}</p></div></header>
<main><div class="wrap">{corps}</div></main><footer><div class="wrap">Bac Pro Boulangerie-Pâtisserie · Lycée Le Castel, Dijon · M. Perrier</div></footer>{js}</body></html>
'''
def li(href,t,sub='',tag='',ext=True):
    x=' target="_blank" rel="noopener"' if ext else ''
    return f'<li><a href="{e(href)}"{x}><b>{e(t)}</b>{f"<span>{e(sub)}</span>" if sub else ""}{f"<i>{e(tag)}</i>" if tag else ""}</a></li>'
def pdf(c,n): return f'{c}_{n}.pdf'
O=list(S)
SUIVI='<script src="%sassets/suivi.js?v=1"></script>'
for i,c in enumerate(O):
    s=S[c]; j=JEUX.get(c,[]); b=[]
    b.append('<section class="bloc goals"><h2>Ce que je dois savoir faire</h2><ul>'+''.join(f'<li>{e(x.lstrip("• ").replace(chr(160)," "))}</li>' for x in D[c]['limites'])+'</ul></section>')
    if c in FILM:
        n,a,d=FILM[c]; b.append(f'<section class="bloc o1 film"><h2>La vidéo du chapitre</h2><video controls playsinline preload="none" poster="{n}.jpg" src="{n}.mp4" aria-label="{e(a)}"></video><p>{e(a)} · {d}</p></section>')
    b.append('<section class="bloc o1"><h2>Apprendre</h2><ul class="liens">'+li(pdf(c,'Cours'),'Le cours','Le cours complet, avec les schémas','PDF')+'</ul></section>')
    t='<section class="bloc o2"><h2>S\'entraîner</h2><ul class="liens">'
    for h,a,d in j: t+=li('../'+h if not h.startswith(s+'/') else h.split('/')[1],a,d,'Jeu',False)
    t+=li(pdf(c,'Activites'),'La fiche d\'activités','À imprimer ou à faire au brouillon','PDF')+li(pdf(c,'Carte_mentale_vierge'),'La carte mentale à compléter','De mémoire, sans regarder le cours','PDF')
    for u,a,d in EXO.get(c,[]): t+=li(T+u+'/',a,d,'Exercice')
    b.append(t+'</ul></section>')
    if c in ANIM or c in VID:
        t='<section class="bloc o3"><h2>Voir pour comprendre</h2><ul class="liens">'
        for u,a in ANIM.get(c,[]): t+=li(A+u,a,'','Animation')
        for u,a,d in VID.get(c,[]): t+=li(Y+u,a,d,'Vidéo')
        b.append(t+'</ul></section>')
    b.append('<section class="bloc o4"><h2>Retenir</h2><ul class="liens">'+li(pdf(c,'Fiche_recap'),'La fiche récap','L\'essentiel sur une page','PDF')+li(pdf(c,'Carte_mentale'),'La carte mentale remplie','Pour vérifier la tienne','PDF')+'</ul></section>')
    b.append('<section class="bloc o5"><h2>Aller plus loin</h2><ul class="liens">'+''.join(li(r['url'],re.sub(r'^« (.*) »$',r'\1',r['titre']).replace(chr(160),' '),r['source'].replace(chr(160),' '),'Lire') for r in D[c]['res'])+'</ul></section>')
    f=f'<label class="fait"><input type="checkbox" data-suivi="{s}"> J\'ai révisé ce chapitre</label>'
    if c in EXO or c in ANIM: f+=f'<p class="src">Exercices et animations : <a href="{T}" target="_blank" rel="noopener">technomitron.aainb.com</a> (AAINB), licence <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.fr" target="_blank" rel="noopener">CC BY-NC-SA 4.0</a>.</p>'
    n='<nav class="suite">'
    if i: n+=f'<a href="../{S[O[i-1]]}/">← {num(O[i-1])} {e(tit(O[i-1]))}</a>'
    if i<len(O)-1: n+=f'<a class="r" href="../{S[O[i+1]]}/">{num(O[i+1])} {e(tit(O[i+1]))} →</a>'
    n+='</nav>'
    open(f'{R}techno/{s}/index.html','w').write(page(f'{num(c)} {tit(c)}',num(c)+''.join(f' · CCF {k}' for k in CCF(c)),tit(c),'',('../','Tous les cours'),'<div class="blocs">'+b[0]+'<div class="col">'+''.join(x for x in b[1:] if re.match(r'<section class="bloc o[134]',x))+'</div><div class="col">'+''.join(x for x in b[1:] if re.match(r'<section class="bloc o[25]',x))+'</div></div>'+f+n,'../../',js=SUIVI%'../../').replace('<p></p>',''))
def ligne(c,up=''):
    g=''.join(f'<i>{x}</i>' for x in (['Vidéo'] if c in FILM else [])+(['Jeu'] if c in JEUX else [])+([f'CCF {k}' for k in CCF(c)] if not up else []))
    return f'<li data-ligne="{S[c]}"><a href="{up}{S[c]}/"><span class="n">{num(c)}</span><span class="t"><b>{e(tit(c))}</b><span class="g">{g}</span></span><span class="ok" aria-label="révisé"></span></a></li>'
CHRONO=lambda u,p: f'<a class="card" href="{u}"><div class="ico num">5</div><div><h2>5 minutes chrono</h2><p>{p}</p><span class="more">Jouer →</span></div></a>'
G=[('S1','La culture professionnelle'),('S2','Les matières premières'),('S3','Les techniques professionnelles')]
co=f'<div class="grid"><a class="card" href="ccf1/"><div class="ico num">1</div><div><h2>Réviser le CCF 1</h2><p>En première : le livret de révision et les {len(CCF1)} chapitres à connaître</p><span class="more">Ouvrir →</span></div></a><a class="card" href="ccf2/"><div class="ico num">2</div><div><h2>Réviser le CCF 2</h2><p>En terminale : les {len(CCF2)} chapitres à connaître</p><span class="more">Ouvrir →</span></div></a>{CHRONO("cinq-minutes/","10 questions rapides : tous les chapitres, ton CCF ou tes thèmes")}</div>'
for g,l in G: co+=f'<h2 class="part"><span>{g}</span> {l}</h2><ol class="liste">'+''.join(ligne(c) for c in O if c.startswith(g))+'</ol>'
open(R+'techno/index.html','w').write(page('Technologie','Cours et révisions','Technologie','Tous les cours, dans l\'ordre du référentiel',('../','Accueil'),co,'../',js=SUIVI%'../'))
co='<div class="grid"><a class="card" href="Livret_revision_CCF1.pdf" target="_blank" rel="noopener"><div class="ico num">28</div><div><h2>Lire le livret</h2><p>28 pages, à lire sur le téléphone ou l\'ordinateur</p><span class="more">Ouvrir le PDF →</span></div></a><a class="card" href="Livret_revision_CCF1_a_imprimer.pdf" target="_blank" rel="noopener"><div class="ico num">A4</div><div><h2>Imprimer le livret</h2><p>Recto verso, retourner sur le bord court, puis plier et agrafer</p><span class="more">Ouvrir le PDF →</span></div></a>'+CHRONO('../cinq-minutes/?ccf=1','10 questions rapides sur les chapitres du CCF 1')+'</div>'
co+=f'<h2 class="part">Les 19 chapitres à réviser <em data-compte></em></h2><ol class="liste">'+''.join(ligne(c,'../') for c in O if c in CCF1)+'</ol><p class="src">Coche « J\'ai révisé ce chapitre » en bas de chaque page : ta liste se remplit toute seule, sur cet appareil.</p>'
open(R+'techno/ccf1/index.html','w').write(page('Réviser le CCF 1','Première situation','Réviser le CCF 1','Technologie, en fin de première',('../','Tous les cours'),co,'../../',js=SUIVI%'../../'))
co='<div class="grid">'+CHRONO('../cinq-minutes/?ccf=2','10 questions rapides sur les chapitres du CCF 2')+f'</div><h2 class="part">Les {len(CCF2)} chapitres à réviser <em data-compte></em></h2>'
for g,l in G: co+=f'<h2 class="part"><span>{g}</span> {l}</h2><ol class="liste">'+''.join(ligne(c,'../') for c in O if c in CCF2 and c.startswith(g))+'</ol>'
co+='<p class="src">Les chapitres S1.8.1 et S1.8.3 sont aussi au CCF 1 : ici, c\'est une révision.</p><p class="src">Coche « J\'ai révisé ce chapitre » en bas de chaque page : ta liste se remplit toute seule, sur cet appareil.</p>'
os.makedirs(R+'techno/ccf2',exist_ok=True)
open(R+'techno/ccf2/index.html','w').write(page('Réviser le CCF 2','Deuxième situation','Réviser le CCF 2','Technologie, en terminale',('../','Tous les cours'),co,'../../',js=SUIVI%'../../'))
open(R+'assets/techno.css','w').write('''.blocs{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:-44px;position:relative;align-items:start}
.col{display:grid;gap:20px}
.bloc{background:var(--card);border-radius:4px;border-top:3px solid var(--cu);padding:22px 24px;box-shadow:0 1px 2px rgba(0,0,0,.06),0 8px 24px rgba(0,0,0,.06)}
.bloc h2,.part{font-family:'DM Serif Display',serif;font-weight:400;font-size:24px;line-height:1.15;margin:0 0 10px}
.goals{grid-column:1/-1;border-top-color:var(--slate)}
.goals ul{margin:0;padding-left:20px}.goals li{margin:4px 0}
.liens{list-style:none;margin:0;padding:0}.liens li+li{border-top:1px solid var(--line)}
.liens a{display:grid;grid-template-columns:1fr auto;gap:0 14px;align-items:center;padding:12px 0;color:inherit;text-decoration:none;min-height:44px}
.liens b{font-weight:700}.liens span{grid-column:1;color:var(--soft);font-size:14px;line-height:1.4}
.liens i,.liste i{font-style:normal;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#8A5222;border:1px solid var(--line);border-radius:3px;padding:3px 7px;white-space:nowrap}
.liens i{grid-column:2;grid-row:1}
.liens a:hover b,.liste a:hover b{color:#8A5222;text-decoration:underline;text-underline-offset:3px}
a:focus-visible,label:focus-within{outline:2px solid var(--cu);outline-offset:3px}
.film video{display:block;width:100%;aspect-ratio:16/9;background:#14101c;border-radius:3px}.film p{margin:10px 0 0;color:var(--soft);font-size:14px}
.fait{display:flex;gap:12px;align-items:center;margin:24px 0 0;padding:16px 20px;background:var(--card);border-radius:4px;font-weight:700;cursor:pointer;box-shadow:0 1px 2px rgba(0,0,0,.06)}
.fait input{width:22px;height:22px;accent-color:var(--cu);flex:none}
.src{color:var(--soft);font-size:14px;margin:16px 0 0}.src a{color:inherit}
.suite{display:flex;flex-wrap:wrap;gap:10px 24px;justify-content:space-between;margin:28px 0 0;padding-top:18px;border-top:1px solid var(--line)}
.suite a{color:var(--slate);font-weight:700;font-size:15px;text-decoration:none;padding:6px 0}.suite a:hover{color:#8A5222}.suite .r{margin-left:auto;text-align:right}
a.card.une{margin-top:-44px;position:relative}
.part{margin:36px 0 12px}.part span{color:#8A5222}.part em{font:700 15px 'DM Sans',sans-serif;color:var(--soft);margin-left:8px}
.liste{list-style:none;margin:0;padding:0;background:var(--card);border-radius:4px;box-shadow:0 1px 2px rgba(0,0,0,.06),0 8px 24px rgba(0,0,0,.06)}
.liste li+li{border-top:1px solid var(--line)}
.liste a{display:flex;gap:10px;align-items:center;padding:14px 20px;color:inherit;text-decoration:none;min-height:48px}
.liste .n{flex:none;width:68px;color:#8A5222;font-weight:700;font-variant-numeric:tabular-nums}
.liste .t{flex:1;display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;justify-content:space-between}.liste .g{display:flex;gap:6px}.liste .g:empty{display:none}
.liste b{font-weight:500;font-size:17px;line-height:1.3}
.liste .ok{flex:none;width:18px;height:18px;border-radius:50%;border:2px solid var(--line)}
.liste li.vu .ok{border-color:#2F6B4F;background:#2F6B4F url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='white' stroke-width='2.6'%3E%3Cpath d='M4 8.5l2.7 2.7L12 5.5'/%3E%3C/svg%3E") center/14px no-repeat}
@media (max-width:860px){.blocs{grid-template-columns:1fr}.col{display:contents}.goals{order:0}.o1{order:1}.o2{order:2}.o3{order:3}.o4{order:4}.o5{order:5}}
@media (max-width:560px){.liste .t{flex-direction:column;align-items:flex-start}}
@media (max-width:560px){.liste a{padding:13px 14px}.liste .n{width:58px;font-size:14px}.bloc{padding:20px 18px}}
''')
open(R+'assets/suivi.js','w').write('''// Suivi des révisions : cases cochées, gardées sur l'appareil de l'élève.
(function () {
  const K = 'techno_revises'; let vus = {};
  try { vus = JSON.parse(localStorage.getItem(K)) || {}; } catch (e) { }
  document.querySelectorAll('[data-suivi]').forEach(c => {
    c.checked = !!vus[c.dataset.suivi];
    c.onchange = () => { if (c.checked) vus[c.dataset.suivi] = 1; else delete vus[c.dataset.suivi]; try { localStorage.setItem(K, JSON.stringify(vus)); } catch (e) { } };
  });
  const maj = () => {
    const l = [...document.querySelectorAll('[data-ligne]')]; let n = 0;
    l.forEach(x => { const o = !!vus[x.dataset.ligne]; x.classList.toggle('vu', o); n += o; });
    const c = document.querySelector('[data-compte]'); if (c) c.textContent = n + ' sur ' + l.length;
  };
  maj();
  addEventListener('pageshow', () => { try { vus = JSON.parse(localStorage.getItem(K)) || {}; } catch (e) { } maj(); });
})();
''')
