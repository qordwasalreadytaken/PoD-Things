// Link data for index.html. Edit this file to add/update projects; index.html renders it.
window.PROJECT_LINKS = {
	sections: [
		{
			id: "build-planner-section",
			title: "Build Planner &amp; Synth",
			items: [
				{
					label: "PoD Build Planner, originally by BetweenWalls, maintained by PoD volunteers",
					url: "https://build.pathofdiablo.com/",
					env: "prod",
					github: ["https://github.com/GreenDude120/path-of-diablo-planner"]
				},
				{
					label: "PoD Synth Maker, simulate synth items - New old school UI",
					url: "https://qordwasalreadytaken.github.io/path-of-diablo-planner/synth-maker.html",
					env: "prod",
					github: ["https://github.com/qordwasalreadytaken/path-of-diablo-planner"]
				},
				{
					label: "Test site for the PoD build planner, this is where I break things",
					url: "https://qordwasalreadytaken.github.io/path-of-diablo-planner/index.html",
					env: "dev",
					github: ["https://github.com/qordwasalreadytaken/path-of-diablo-planner"]
				}
			]
		},
		{
			id: "trends-section",
			title: "Trends Analytics",
			items: [
				{
					label: "Trends analytics and reporting",
					url: "https://trends.pathofdiablo.com/",
					env: "prod",
					github: ["https://github.com/GreenDude120/builds_data"]
				},
				{
					label: "Heavy testing site for Trends reporting",
					url: "https://qordwasalreadytaken.github.io/pod-stats/home.html",
					env: "dev",
					github: ["https://github.com/qordwasalreadytaken/pod-stats"]
				},
				{
					label: "Test site for Trends automations only",
					url: "https://qordwasalreadytaken.github.io/pod-auto-test/",
					env: "dev",
					github: [
						"https://github.com/qordwasalreadytaken/pod-auto-test",
						"https://github.com/qordwasalreadytaken/pod-auto-test2"
					]
				}
			]
		},
		{
			id: "oos-section",
			title: "Order of Sanctuary",
			items: [
				{
					label: "PoD Order of Sanctuary, Sethy's awards and achievements",
					url: "https://qordwasalreadytaken.github.io/pod-stats/ranking.html",
					env: "prod",
					github: ["https://github.com/qordwasalreadytaken/pod-stats"]
				}
			]
		},
		{
			id: "runewizard-section",
			title: "Runewizard &amp; Wiki",
			items: [
				{
					label: "PoD Runewizard, maintained by PoD volunteers",
					url: "https://pathofdiablo.com/runewizard/",
					env: "prod",
					github: []
				},
				{
					label: "PoD WikiHelper, makes editing skill changes for the wiki easier",
					url: "https://qordwasalreadytaken.github.io/PoD-WikiHelper/",
					env: "prod",
					github: ["https://github.com/qordwasalreadytaken/PoD-WikiHelper"]
				}
			]
		},
		{
			id: "filter-section",
			title: "Loot Filter Tools",
			items: [
				{
					label: "PoD FilterPhoenix, originally by BetweenWalls, maintained-ish by PoD volunteers",
					url: "https://qordwasalreadytaken.github.io/filterbird/",
					env: "prod",
					github: ["https://github.com/qordwasalreadytaken/filterbird"]
				},
				{
					label: "Qord's Filter, direct link to my loot filter",
					url: "https://raw.githubusercontent.com/qordwasalreadytaken/PoD-Things/main/LootFilter/qordsfilter.filter",
					env: "prod",
					github: ["https://github.com/qordwasalreadytaken/PoD-Things"]
				},
				{
					label: "Visual Point & Click Filter Builder - New old school UI",
					url: "https://qordwasalreadytaken.github.io/filter-builder/filter-builder.html",
					env: "dev",
					github: ["https://github.com/qordwasalreadytaken/filter-builder"]
				},
				{
					label: "Rare properties, eventually a \"what if\" for changing affix and craft properties",
					url: "https://qordwasalreadytaken.github.io/filterbird/data/craft-test.html",
					env: "dev",
					github: ["https://github.com/qordwasalreadytaken/filterbird"]
				},
				{
					label: "Attempted chatbot for filter question answering",
					url: "https://qordwasalreadytaken.github.io/filterbird/filter-assistant.html",
					env: "archived",
					github: ["https://github.com/qordwasalreadytaken/filterbird"]
				}
			]
		},
		{
			id: "history-builder-section",
			title: "History Builder &amp; Synth Viewers",
			items: [
				{
					label: "Better history builder that doesn't rely on wonky build planner imports",
					url: "https://qordwasalreadytaken.github.io/PoD-History-Builder/new-history/wayback.html",
					env: "dev",
					github: ["https://github.com/qordwasalreadytaken/PoD-History-Builder"]
				},
				{
					label: "Deprecated History builder using build planner links to import data, not great and kinda buggy",
					url: "https://qordwasalreadytaken.github.io/PoD-History-Builder/search.html",
					env: "archived",
					github: ["https://github.com/qordwasalreadytaken/PoD-History-Builder"]
				},
				{
					label: "Better Synth item viewer",
					url: "https://qordwasalreadytaken.github.io/PoD-History-Builder/synth-viewer2.html",
					env: "dev",
					github: ["https://github.com/qordwasalreadytaken/PoD-History-Builder"]
				},
				{
					label: "Deprecated Synth item viewer",
					url: "https://qordwasalreadytaken.github.io/PoD-History-Builder/synth-viewer.html",
					env: "archived",
					github: ["https://github.com/qordwasalreadytaken/PoD-History-Builder"]
				},
				{
					label: "PoD Class counts over time, a look a class distribution over time",
					url: "https://qordwasalreadytaken.github.io/PoD-History-Builder/class-counts-over-time/history-dash.html",
					env: "dev",
					github: ["https://github.com/qordwasalreadytaken/PoD-History-Builder"]
				}
			]
		},
		{
			id: "population-section",
			title: "Population &amp; Build Explorer",
			items: [
				{
					label: "PoD Popuation Watcher, counting public vs private games and players - New old school UI",
					url: "https://qordwasalreadytaken.github.io/pod-population/",
					env: "dev",
					github: ["https://github.com/qordwasalreadytaken/pod-population"]
				},
				{
					label: "Sibling of PoD Popuation Watcher, focus on public games - New old school UI",
					url: "https://qordwasalreadytaken.github.io/pod-population/activity.html",
					env: "dev",
					github: ["https://github.com/qordwasalreadytaken/pod-population"]
				},
				{
					label: "Build Explorer, a different way to look at character buids in use - New old school UI",
					url: "https://qordwasalreadytaken.github.io/PoDBuildExplorer/Builds.html",
					env: "dev",
					github: ["https://github.com/qordwasalreadytaken/PoDBuildExplorer"]
				},
				{
					label: "Community Video Content Showcase - New old school UI",
					url: "https://qordwasalreadytaken.github.io/PoDBuildExplorer/videos.html",
					env: "dev",
					github: ["https://github.com/qordwasalreadytaken/PoDBuildExplorer"]
				}
			]
		},
		{
			id: "my-characters-section",
			title: "Personal Character Archive",
			items: [
				{
					label: "Test Project - Personal character Archive - New old school UI",
					url: "https://qordwasalreadytaken.github.io/My-PoD-Characters/",
					env: "dev",
					github: ["https://github.com/qordwasalreadytaken/My-PoD-Characters"]
				},
				{
					label: "Test Project - Personal character Archive links - New old school UI",
					url: "https://qordwasalreadytaken.github.io/My-PoD-Characters/links.html",
					env: "dev",
					github: []
				},
				{
					label: "Test Project - Personal character Archive character display pages - New old school UI",
					url: "https://qordwasalreadytaken.github.io/My-PoD-Characters/character.html",
					env: "dev",
					github: []
				}
			]
		},
		{
			id: "arreat-summit-section",
			title: "Mirror of Arreat Summit",
			items: [
				{
					label: "Personal mirror/archive of Arreat Summit without D2R changes",
					url: "https://qordwasalreadytaken.github.io/arreatsummit/index.htm",
					env: "prod",
					github: ["https://github.com/qordwasalreadytaken/arreatsummit"]
				}
			]
		}		
	],
	adminSection: {
		id: "admin-section",
		title: "Admin Sites",
		items: [
			{
				label: "Better history builder that shows recently changed characters",
				url: "https://qordwasalreadytaken.github.io/PoD-History-Builder/new-history/wayback.html?admin=1",
				env: "admin",
				github: []
			},
			{
				label: "PoD Order of Sanctuary, showing breakdown of XP",
				url: "https://qordwasalreadytaken.github.io/pod-stats/ranking-xp-breakdown.html",
				env: "admin",
				github: []
			},
			{
				label: "PoD Order of Sanctuary, ranking without items",
				url: "https://qordwasalreadytaken.github.io/pod-stats/ranking-noitems.html",
				env: "admin",
				github: []
			},
			{
				label: "New JS heavy Trends reporting test site, Admin",
				url: "https://qordwasalreadytaken.github.io/pod-stats/home.html?admin=1&m=sc",
				env: "admin",
				github: []
			},
			{
				label: "New JS class reporting, Admin",
				url: "https://qordwasalreadytaken.github.io/pod-stats/class.html?admin=1&m=sc",
				env: "admin",
				github: []
			}
		]
	}
};
