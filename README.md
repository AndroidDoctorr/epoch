# Epoch

Open index.html in a modern desktop browser. No build, server, API key or network connection is required. Internet access enables external reading and 30 photographs from Wikimedia Commons. Each photo has a source, author and license in its event panel. See photographs.js for the catalog. Offline, the timeline retains local illustrations or text and links to the photo records. User attachments stay in the browser.

For a self-hosted photo collection, run `node cache-photos.cjs` from this folder with Node 20+ and internet access. Deploy the resulting `images/commons/` folder and `localphotos.js` together. The command preserves the JPEGs and source credits, skips existing files and leaves missing photos linked to Commons. Cards crop previews to fit. The event panel shows the full image.

On a touchscreen, spread two fingers to zoom in or pinch them together to zoom out. The timeline zooms around the date between your fingers. On the map the same gesture zooms geography without moving through time. Lift one finger to keep panning with the other.

Drag the timeline or use the arrow keys to pan. Scroll to zoom at the cursor, use + and −, or click the tick interval to see a lifetime comparison and choose a scale. The widest interval shows the full two million years. Use / to search, Home to reset. Click small dots to see events without a card.

The ruler is linear. The lower navigation bar gives each period equal space. Era names and boundaries are approximate regional conventions, especially for prehistory. Events are a selection, not a comprehensive dataset. Early fire evidence does not establish the invention of fire-making. The timeline has 198 locally illustrated events and 423 other entries. Use Search history → Text only to browse the new entries. Connected events links work in both directions and let you jump between related people and periods. The 198 local illustrations are distinct. These images are artistic interpretations and may contain historical inaccuracies. Use Search history → New events to see the 196 latest additions. Click overlapping dots to choose from nearby events, or use Earlier event and Later event in the event viewer to follow the current layer.

Select an event to attach PNG, JPEG or WebP files. The newest attachment appears on its card. Use arrows in the detail view to browse attachments. Image prompt prepares text for an external generator. For maps, use a dated, sourced reconstruction and record its provenance in a custom event description.

Personal events and bookmarks use localStorage. Images use IndexedDB. These are specific to the browser profile and may depend on the file location. Clearing site data can erase them. Keep separate originals.

To extend the shared collection edit events.js. Each line contains year (negative for BCE), layer index (0–4), image number, title, place, description and optional reading URL separated by pipes. Append new rows to preserve existing bookmark IDs. Artwork lives in images/.

## World map

Select World map, or open index.html#map. Timeline and map share the selected year. Scroll or use the arrow keys to step between evidence dates. Hold Ctrl while scrolling to zoom geographically, drag to pan, and press the target button to reset geography. Click the date for direct entry. Play advances by available dates, with variable time intervals. Browse lists features at the selected date. Click a name to focus the map. Select a feature for context and provenance.

### Evidence and limitations

* 54 offline historical snapshots from [Historical Basemaps](https://github.com/aourednik/historical-basemaps) by André Ourednik and contributors, adapted under [GPL v3](maps/LICENSE.txt). The source is an evolving compilation, with inconsistent classifications between periods. The filenames and years are listed in the [upstream index](https://github.com/aourednik/historical-basemaps/blob/master/index.json). Between frames Epoch shows the preceding snapshot with its date. The isolated 123,000 BCE archaic human range map is suppressed after 95,000 BCE to avoid carrying it into much later prehistory. This cutoff is a display choice. No boundaries are interpolated.
* The historical data files under maps/ are editable arrays of name, source precision, type, parent and polygon coordinates. They retain named polygons and multipolygons. Rings are simplified with a Douglas–Peucker tolerance of 0.04 degrees on a 0.01-degree grid, stored as alternating longitude and latitude in hundredths of a degree. Unnamed features and unused metadata are omitted. Outlines can overlap and small features may disappear. The original GeoJSONs are available in the [source directory](https://github.com/aourednik/historical-basemaps/tree/master/geojson).
* Modern land and country reference from [Natural Earth](https://www.naturalearthdata.com/), public domain, 1:50m land and admin 0 countries. The modern frame is a reference, not a date-specific survey. Modern coastlines are fixed, including in the Pleistocene. Water crossings and exposed land bridges may therefore look very different today. The display uses a cylindrical projection, unsuitable for area measurements.
* The 11 migration examples and 12 archaeological sites in evidence.js are curated interpretations with individual research links. Paths are schematic, with approximate visibility windows. Arrows do not measure movement speed, numbers or extent at any specific year. A site marks evidence in a locality. Absence of a feature does not indicate absence of people. Names for cultural and linguistic communities are not statements of political unity, exclusive ownership, modern identity or sovereignty.
* Map data optionally loads [Seshat Cliopatria](https://github.com/Seshat-Global-History-Databank/cliopatria), Bennett, Mutch, Chalstrey et al., [Scientific Data](https://doi.org/10.1038/s41597-025-04516-9), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The optional download needs network access or an official local ZIP or GeoJSON. It uses inclusive FromYear and ToYear intervals, rounds coordinates to hundredths of degrees and thins closely spaced points. The archive is cached locally when storage allows. Reopen Map data to use it after reloading. The importer was tested with synthetic records, not the full upstream archive.

The original text collections live in milestones.js and discoveries.js. Preserve the h-prefixed discovery IDs as well as the existing milestone IDs. Preserve the t-prefixed IDs when editing them so bookmarks and photos continue to work. The related title must exactly match an existing event title. Some entries use a representative year within a lifetime or a longer process.

## Prehistory and technology

Search for prehistory to browse entries through 3500 BCE. The earlier discoveries collection contains 82 additions about prehistory and early societies plus 81 later technology milestones. The Technology layer includes 113 of these additions. Click a dot to inspect a cluster of nearby events even at the widest scale.

The dates in discoveries.js locate evidence in time. An excavated object can give a minimum age for a practice, and the year of a patent or surviving text can be much later than the underlying idea. Archaeological ages are rounded and BCE placements are approximate. Each entry includes a reading link and a two-way connection to another event.

## Layers, durations and comparisons

Daily Life contains 25 interpretive scenes. Dates for representative scenes are approximate. Religion & ideas, Trade and Human species include events shared with the original layers. On smaller screens use the layers icon at the left of the scrolling categories. Search can isolate illustrated entries. The 90 new WebP files are museum-style AI interpretations, including 31 illustrations for older entries. They are unsuitable as documentary evidence.

Use Durations to display overlapping periods and lifetimes. Change the category or open List to search across the full timeline. The catalog has 189 ranges. Period boundaries, births and deaths may be uncertain. In particular, Homo habilis predates the visible left edge. A broad interval can contain interruptions. Opening an event shows examples from other places, with a control for additional overlaps. Measure compares dates without a year zero.

The map has independent toggles for migrations and trade. Ochre dotted links are schematic connections between hubs. Individual merchants often traveled only part of a network. The 19 trade examples use illustrative date windows, with separate records for the first Ideal X voyage and later international container traffic. From a linked event choose Explore route on map.

## Trends and data

Trends shares the event ruler. Select a series, then Fit for its full time range. Scroll or pinch to examine a shorter interval. Trends and Durations share a drawer. Between available data points the chart interpolates in display space. These lines illustrate broad patterns and cannot resolve short-term changes within a sampling gap.

* Population uses selected historical estimates in millions from the [US Census Bureau](https://www.census.gov/data/tables/time-series/demo/international-programs/historical-est-worldpop.html), then rounded milestones and projections from [UN World Population Prospects](https://population.un.org/wpp/). The logarithmic scale makes equal ratios appear as equal heights. The band shows differences between selected published estimates, without a statistical confidence interpretation.
* Climate uses a subset of [Jouzel et al., 2007, EPICA Dome C](https://www.ncei.noaa.gov/pub/data/paleo/icecore/antarctica/epica_domec/edc3deuttemp2007-noaa.txt), NOAA NCEI. Available temperature estimates are averaged in 500-year bins relative to the study’s last-millennium baseline. This is a local Antarctic ice-core reconstruction.
* Sea level uses a subset of [Spratt and Lisiecki, 2016, NOAA NCEI](https://doi.org/10.25921/rd66-5820), the five-record long stack and its bootstrap standard deviation. Values are rounded to meters. The youngest millennia are excluded. Both paleoclimate series use 1950 as the reference for years before present. Data accessed December 25, 2026.

Keep the additions and scenes in expansion.js append-only to preserve personal bookmarks and photos. Their IDs use x and life prefixes. Refresh asset version queries in index.html after changing scripts or styles.
