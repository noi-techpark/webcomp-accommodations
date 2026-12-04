// SPDX-FileCopyrightText: NOI Techpark <digital@noi.bz.it>
//
// SPDX-License-Identifier: AGPL-3.0-or-later

// Accommodation sources with their point color, same colors as in webcomp-gastronomies
export const SOURCES = [
	{ key: 'lts', label: 'LTS', color: '#97be0e' },
	{ key: 'discoverswiss', label: 'discover.swiss', color: '#d52b1e' }
];

// The tiles carry these fields as JSON in the "data" property, needed to color the points by source
export const GEO_TILE_JSONSELECTOR = 'Source,Shortname';

export default {
	API_BASE_URL: process.env.TOURISM_BASE_PATH || 'https://tourism.opendatahub.com/v1',
	GEO_BASE_URL: process.env.GEO_BASE_PATH || 'https://geo.api.opendatahub.com',
	BASEMAP_STYLE_URL: process.env.BASEMAP_STYLE_URL || 'https://tiles.openfreemap.org/styles/positron',
	ORIGIN: 'webcomp-accommodations'
};
