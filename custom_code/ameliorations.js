/* Sources, infobulles de l'exercice 1, surbrillance au survol, confort PC / smartphone */
(function () {
    // ---------- Sources propres à chaque exercice ----------
    var sources = [
        'CORINE Land Cover 2018 ; IGN, BD TOPO® 2026 ; © OpenStreetMap, contributeurs ; Plotaroute, ' +
            'Matthew Potter, tracés GPX des circuits.',
        'IGN–INSEE, Contours… IRIS® 2026 ; INSEE, Recensement de la population 2023.',
        'IGN, BD TOPO® 2026 ; IGN–INSEE, Contours… IRIS® 2026 ; © OpenStreetMap, contributeurs.',
        'IGN, photographies aériennes historiques de 1969 et 2019.'
    ];
    var pied = document.createElement('div');
    pied.id = 'pied';
    pied.innerHTML = '<div id="sources"></div>';
    var credits = document.getElementById('credits');
    credits.parentNode.insertBefore(pied, credits);
    pied.appendChild(credits);
    function majSources(i) { document.getElementById('sources').innerHTML = 'Sources : ' + sources[i]; ajuster(); window.recadrer(); }
    // Réduit la police juste assez pour que les sources tiennent sur une ligne
    function ajuster() {
        var el = document.getElementById('sources');
        el.style.fontSize = '';
        el.style.whiteSpace = '';
        var taille = parseFloat(getComputedStyle(el).fontSize);
        while (el.scrollWidth > el.clientWidth && taille > 10) {
            taille -= 0.25;
            el.style.setProperty('font-size', taille + 'px', 'important');
        }
        // Toujours trop long : passage à la ligne plutôt qu'un texte illisible
        if (el.scrollWidth > el.clientWidth) { el.style.whiteSpace = 'normal'; }
    }
    majSources(0);

    // ---------- Infobulles ajoutées (exercice 1) : couches qui n'en avaient pas ----------
    var fiches = [
        [lyr_GareSNCF_20, 'Gare', 'Gare SNCF du Mans'],
        [lyr_Mairie_21, 'Mairie', 'Mairie du Mans'],
        [lyr_Arrtsdetramway_19, 'Tram', 'Arrêt de tramway'],
        [lyr_Voiesdetramway_18, 'Tram', 'Voie de tramway'],
        [lyr_Voiesdetrain_17, 'Train', 'Voie ferrée'],
        [lyr_Routesimportantes_16, 'Route', 'Route importante'],
        [lyr_Aroport_15, 'Aéroport', 'Emprise de l’aéroport'],
        [lyr_CitPlantagent_13, 'Quartier', 'Cité Plantagenêt'],
        [lyr_Centreville_12, 'Quartier', 'Centre-ville'],
        [lyr_PleAutomobileTechnologique_11, 'Site', null], // nom lu dans les données (TOPONYME)
        [lyr_LeMans_22, 'Commune', 'Le Mans']
    ];
    // Grandes surfaces : on ne réagit qu'au passage sur leur contour
    var contourSeul = [lyr_LeMans_7, lyr_LeMans_9, lyr_LeMans_22, lyr_tampon_5];

    function presDuContour(objet, coord, tol) {
        var g = objet.getGeometry(), type = g.getType();
        if (type.indexOf('Polygon') === -1) { return true; }
        var polys = type === 'Polygon' ? [g.getCoordinates()] : g.getCoordinates();
        var bords = new ol.geom.MultiLineString([].concat.apply([], polys));
        var p = bords.getClosestPoint(coord);
        return Math.hypot(p[0] - coord[0], p[1] - coord[1]) <= tol * map.getView().getResolution();
    }

    // ---------- Surbrillance légère (contour seulement, sans masquer la carte) ----------
    var source = new ol.source.Vector();
    function trait(couleur, largeur) { return new ol.style.Stroke({ color: couleur, width: largeur }); }
    var surbrillance = new ol.layer.Vector({
        map: map,
        source: source,
        style: function (f) {
            if (/Point/.test(f.getGeometry().getType())) {
                return new ol.style.Style({ image: new ol.style.Circle({ radius: 10,
                    fill: new ol.style.Fill({ color: 'rgba(255,235,80,.35)' }), stroke: trait('#ffe94a', 2) }) });
            }
            return [new ol.style.Style({ stroke: trait('rgba(255,235,80,.45)', 7) }),
                    new ol.style.Style({ stroke: trait('rgba(255,255,255,.95)', 1.5) })];
        }
    });
    var courant = null;
    function surligner(objet) {
        if (objet === courant) { return; }
        courant = objet;
        source.clear();
        if (objet) { source.addFeature(objet); }
    }

    function objetsSous(evt, tactile) {
        var tol = tactile ? 12 : 4, liste = [];
        map.forEachFeatureAtPixel(map.getEventPixel(evt.originalEvent), function (objet, couche) {
            if (couche && couche !== surbrillance && couche.get('fieldLabels')) { liste.push({ objet: objet, couche: couche }); }
        }, { hitTolerance: tol });
        liste.forEach(function (e) { e.bord = presDuContour(e.objet, evt.coordinate, tol + 2); });
        return liste;
    }

    function rang(e) {
        var t = e.objet.getGeometry().getType();
        return /Point/.test(t) ? 0 : /Line/.test(t) ? 1 : 2;
    }

    function infos(evt, tactile) {
        if ((typeof measuring !== 'undefined' && measuring) || sketch) { surligner(null); return; }
        var liste = objetsSous(evt, tactile);

        var cible = liste.filter(function (e) { return contourSeul.indexOf(e.couche) === -1 || e.bord; })
            .sort(function (a, b) { return rang(a) - rang(b); })[0];
        surligner(cible ? cible.objet : null);

        var html = '', vus = [];
        liste.forEach(function (e) {
            var fiche = fiches.filter(function (f) { return f[0] === e.couche; })[0];
            var lignes;
            if (fiche) {
                if (e.couche === lyr_LeMans_22 && !e.bord) { return; }
                var valeur = fiche[2] || e.objet.get('TOPONYME');
                if (!valeur || vus.indexOf(fiche[1] + valeur) !== -1) { return; }
                vus.push(fiche[1] + valeur);
                lignes = '<tr><td colspan="2"><strong>' + fiche[1] + '</strong><br />' + valeur + '</td></tr>';
            } else if (e.couche.get('interactive') !== false) {
                // Infobulles d'origine, inchangées
                lignes = createPopupField(e.objet, e.objet.getKeys(), e.couche);
            } else { return; }
            html += '<li><table><a><b>' + e.couche.get('popuplayertitle') + '</b></a>' + lignes + '</table></li>';
        });

        if (html) {
            content.innerHTML = '<ul>' + html + '</ul>';
            container.style.display = 'block';
            overlayPopup.setPosition(evt.coordinate);
            // Trop près du haut de l'écran : la bulle passe sous le pointeur
            container.classList.remove('dessous');
            container.classList.toggle('dessous', evt.pixel[1] < container.offsetHeight + 16 && evt.pixel[1] < map.getSize()[1] / 2);
        } else {
            container.style.display = 'none';
        }
    }

    // Une infobulle « figée » par un clic reste affichée jusqu'à Échap, la croix ou un clic à côté
    function figer(etat) {
        window.bulleFigee = etat;
        container.classList.toggle('figee', etat);
    }
    function effacer() { if (!window.bulleFigee) { surligner(null); } }
    function liberer() { figer(false); surligner(null); }
    function fermerBulle() { liberer(); container.style.display = 'none'; }

    // Souris : au survol (la fonction d'origine est remplacée)
    window.onPointerMove = function (evt) {
        if (!window.bulleFigee && evt.originalEvent.pointerType !== 'touch') { infos(evt, false); }
    };
    // Clic ou toucher : l'infobulle reste affichée pour pouvoir la lire et la faire défiler
    map.on('singleclick', function (evt) {
        if ((typeof measuring !== 'undefined' && measuring) || sketch) { return; }
        figer(false);
        infos(evt, evt.originalEvent.pointerType === 'touch');
        figer(container.style.display === 'block');
        if (window.bulleFigee) { content.scrollTop = 0; }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { fermerBulle(); } });
    // Un clic sur l'infobulle elle-même la fige aussi
    container.addEventListener('click', function (e) { if (e.target.id !== 'popup-closer') { figer(true); } });

    map.getViewport().addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { effacer(); } });
    map.getViewport().addEventListener('wheel', effacer);
    document.getElementById('popup-closer').addEventListener('click', liberer);
    document.addEventListener('change', function (e) {
        if (e.target.name === 'exercice') { majSources(+e.target.id.split('-')[1]); }
        fermerBulle();
    });

    // Au doigt, chaque bouton réagissait deux fois (touchstart puis click) : on ne garde que click
    measureButton.removeEventListener('touchstart', handleMeasure);
    geolocateButton.removeEventListener('touchstart', handleGeolocate);

    // La hauteur du bloc sources sert à placer l'échelle et la flèche du nord sur smartphone
    function mesurer() {
        ajuster();
        document.documentElement.style.setProperty('--pied', pied.offsetHeight + 'px');
        map.updateSize();
    }
    if (window.ResizeObserver) { new ResizeObserver(mesurer).observe(pied); }
    window.addEventListener('resize', mesurer);
    mesurer();
    window.recadrer();
})();

/* Pas de simplification des polygones à l'affichage : OpenLayers simplifie chaque polygone séparément,
   ce qui décale les limites communes et laisse voir le fond de carte entre deux zones voisines */
(function () {
    ol.geom.Polygon.prototype.getSimplifiedGeometryInternal = function () { return this; };
    ol.geom.MultiPolygon.prototype.getSimplifiedGeometryInternal = function () { return this; };
})();
