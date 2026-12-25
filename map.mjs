import {geoNaturalEarth1,geoPath} from 'd3-geo'
import {feature} from 'topojson-client'
import fs from 'node:fs'
const land=JSON.parse(fs.readFileSync('node_modules/world-atlas/land-110m.json'))
const proj=geoNaturalEarth1().fitExtent([[8,8],[892,452]],{type:'Sphere'})
const path=geoPath(proj).digits(1)(feature(land,land.objects.land))
const pins=[[55,25],[54,24],[56,25],[45,24],[51,25],[58,23],[48,29],[50,26],[-98,39],[-2,54],[134,-25],[-105,57],[174,-41]].map(p=>proj(p).map(Math.round))
fs.writeFileSync('src/earth.json',JSON.stringify({path,pins}))
