(() => {
    var e = {
            5132: function (e, t, a) {
                a(9461),
                    a(7624),
                    a(286),
                    a(8334),
                    a(2338),
                    a(3695),
                    a(322),
                    a(941),
                    a(5134),
                    a(1655),
                    a(4345),
                    a(7527),
                    a(3973),
                    a(78);
            },
            78: function () {
                function e() {
                    let e = Webflow.require("ix3");
                    e.ready().then(() => {
                        let t = e.getInstance();
                        t &&
                            (t.register(
                                [
                                    {
                                        id: "i-f8970db2",
                                        scope: { type: "site" },
                                        triggers: [
                                            [
                                                "wf:click",
                                                { controlType: "standard", pluginConfig: { click: "each" } },
                                                ["wf:class", ["fs-styleguide_header"]],
                                            ],
                                        ],
                                        deleted: !1,
                                    },
                                    {
                                        id: "i-1074df8b",
                                        scope: { type: "site" },
                                        triggers: [
                                            [
                                                "wf:scroll",
                                                {
                                                    controlType: "scroll",
                                                    scrollTriggerConfig: {
                                                        clamp: !0,
                                                        start: "top 90%",
                                                        end: "bottom top",
                                                        scrub: null,
                                                        enter: "play",
                                                        leave: "none",
                                                        enterBack: "none",
                                                        leaveBack: "none",
                                                    },
                                                },
                                                [
                                                    "wf:attribute",
                                                    '[animation="opacity"]',
                                                    { relationship: "none", firstMatchOnly: !1 },
                                                ],
                                            ],
                                        ],
                                        timelineIds: ["t-7f9ec524"],
                                        deleted: !1,
                                    },
                                    {
                                        id: "i-4a5a0e5b",
                                        scope: { type: "site" },
                                        triggers: [["wf:load", { controlType: "load" }]],
                                        timelineIds: ["t-8b4e7338"],
                                        deleted: !1,
                                    },
                                    {
                                        id: "i-02edd53b",
                                        scope: { type: "site" },
                                        triggers: [
                                            [
                                                "wf:scroll",
                                                {
                                                    controlType: "scroll",
                                                    scrollTriggerConfig: {
                                                        clamp: !0,
                                                        start: "top bottom",
                                                        end: "bottom 50%",
                                                        scrub: 0.8,
                                                        enter: "play",
                                                        leave: "none",
                                                        enterBack: "none",
                                                        leaveBack: "none",
                                                    },
                                                },
                                                [
                                                    "wf:attribute",
                                                    '[animation="h2"]',
                                                    { relationship: "none", firstMatchOnly: !1 },
                                                ],
                                            ],
                                        ],
                                        timelineIds: ["t-e3aa2d5e"],
                                        deleted: !1,
                                    },
                                    {
                                        id: "i-bad0d1d0",
                                        scope: { type: "site" },
                                        triggers: [
                                            [
                                                "wf:scroll",
                                                {
                                                    controlType: "scroll",
                                                    scrollTriggerConfig: {
                                                        clamp: !0,
                                                        start: "top bottom",
                                                        end: "bottom 50%",
                                                        scrub: 0.8,
                                                        enter: "play",
                                                        leave: "none",
                                                        enterBack: "none",
                                                        leaveBack: "none",
                                                    },
                                                },
                                                [
                                                    "wf:attribute",
                                                    '[animation="badge"]',
                                                    { relationship: "none", firstMatchOnly: !1 },
                                                ],
                                            ],
                                        ],
                                        timelineIds: ["t-0698b1b4"],
                                        deleted: !1,
                                    },
                                    {
                                        id: "i-628b02b4",
                                        scope: { type: "site" },
                                        triggers: [
                                            [
                                                "wf:scroll",
                                                {
                                                    controlType: "scroll",
                                                    scrollTriggerConfig: {
                                                        clamp: !0,
                                                        start: "top bottom",
                                                        end: "bottom 50%",
                                                        scrub: 0.8,
                                                        enter: "play",
                                                        leave: "none",
                                                        enterBack: "none",
                                                        leaveBack: "none",
                                                    },
                                                },
                                                [
                                                    "wf:attribute",
                                                    '[animation="description"]',
                                                    { relationship: "none", firstMatchOnly: !1 },
                                                ],
                                            ],
                                        ],
                                        timelineIds: ["t-8b2dc450"],
                                        deleted: !1,
                                    },
                                    {
                                        id: "i-49ce0a89",
                                        scope: { type: "site" },
                                        triggers: [
                                            [
                                                "wf:scroll",
                                                {
                                                    controlType: "scroll",
                                                    scrollTriggerConfig: {
                                                        clamp: !0,
                                                        start: "top bottom",
                                                        end: "bottom 50%",
                                                        scrub: null,
                                                        enter: "play",
                                                        leave: "none",
                                                        enterBack: "none",
                                                        leaveBack: "none",
                                                    },
                                                },
                                                [
                                                    "wf:attribute",
                                                    '[animation="card"]',
                                                    { relationship: "none", firstMatchOnly: !1 },
                                                ],
                                            ],
                                        ],
                                        timelineIds: ["t-48c392b9"],
                                        deleted: !1,
                                    },
                                    {
                                        id: "i-213727af",
                                        scope: { type: "site" },
                                        triggers: [
                                            [
                                                "wf:scroll",
                                                {
                                                    controlType: "scroll",
                                                    scrollTriggerConfig: {
                                                        clamp: !0,
                                                        start: "top 120%",
                                                        end: "bottom top",
                                                        scrub: null,
                                                        enter: "play",
                                                        leave: "none",
                                                        enterBack: "none",
                                                        leaveBack: "reverse",
                                                    },
                                                },
                                                [
                                                    "wf:attribute",
                                                    '[animation="blog"]',
                                                    { relationship: "none", firstMatchOnly: !1 },
                                                ],
                                            ],
                                        ],
                                        timelineIds: ["t-ffc8dd18"],
                                        deleted: !1,
                                    },
                                    {
                                        id: "i-5a56fa5f",
                                        scope: {
                                            type: "component",
                                            componentId: "72f22a77-0fe3-f9cd-2457-b282cb022a8c",
                                        },
                                        triggers: [
                                            [
                                                "wf:hover",
                                                {
                                                    controlType: "standard",
                                                    pluginConfig: { type: "mouseenter", hover: "each" },
                                                },
                                                [
                                                    "wf:attribute",
                                                    "[button]",
                                                    { relationship: "none", firstMatchOnly: !1 },
                                                ],
                                            ],
                                            [
                                                "wf:hover",
                                                {
                                                    control: "reverse",
                                                    controlType: "standard",
                                                    pluginConfig: { type: "mouseleave", hover: "each" },
                                                },
                                                [
                                                    "wf:attribute",
                                                    "[button]",
                                                    { relationship: "none", firstMatchOnly: !1 },
                                                ],
                                            ],
                                        ],
                                        timelineIds: ["t-f9e5a659"],
                                        deleted: !1,
                                    },
                                    {
                                        id: "i-2a04cbc0",
                                        scope: {
                                            type: "component",
                                            componentId: "6d942098-b1f3-8141-35b8-ff1dec22bdd8",
                                        },
                                        triggers: [
                                            [
                                                "wf:hover",
                                                {
                                                    controlType: "standard",
                                                    pluginConfig: { type: "mouseenter", hover: "each" },
                                                },
                                                [
                                                    "wf:attribute",
                                                    "[button]",
                                                    { relationship: "none", firstMatchOnly: !1 },
                                                ],
                                            ],
                                            [
                                                "wf:hover",
                                                {
                                                    control: "reverse",
                                                    controlType: "standard",
                                                    pluginConfig: { type: "mouseleave", hover: "each" },
                                                },
                                                [
                                                    "wf:attribute",
                                                    "[button]",
                                                    { relationship: "none", firstMatchOnly: !1 },
                                                ],
                                            ],
                                        ],
                                        timelineIds: ["t-53408adf"],
                                        deleted: !1,
                                    },
                                    {
                                        id: "i-8f977ba8",
                                        scope: { type: "pages", value: ["69b836e6bafbba4fa18158b3"] },
                                        triggers: [["wf:load", { controlType: "load" }]],
                                        timelineIds: ["t-22140e7d"],
                                        deleted: !1,
                                    },
                                    {
                                        id: "i-d4132766",
                                        scope: { type: "pages", value: ["69b836e6bafbba4fa18158b3"] },
                                        triggers: [
                                            [
                                                "wf:scroll",
                                                {
                                                    controlType: "scroll",
                                                    scrollTriggerConfig: {
                                                        clamp: !0,
                                                        start: "top 90%",
                                                        end: "bottom top",
                                                        scrub: null,
                                                        enter: "play",
                                                        leave: "none",
                                                        enterBack: "none",
                                                        leaveBack: "none",
                                                    },
                                                },
                                                [
                                                    "wf:attribute",
                                                    '[card-anim="second"]',
                                                    { relationship: "none", firstMatchOnly: !1 },
                                                ],
                                            ],
                                        ],
                                        timelineIds: ["t-ca41ca93"],
                                        deleted: !1,
                                    },
                                    {
                                        id: "i-afcaf626",
                                        scope: { type: "pages", value: ["69b836e6bafbba4fa18158b3"] },
                                        triggers: [
                                            [
                                                "wf:scroll",
                                                {
                                                    controlType: "scroll",
                                                    scrollTriggerConfig: {
                                                        clamp: !0,
                                                        start: "top 90%",
                                                        end: "bottom top",
                                                        scrub: null,
                                                        enter: "play",
                                                        leave: "none",
                                                        enterBack: "none",
                                                        leaveBack: "none",
                                                    },
                                                },
                                                [
                                                    "wf:attribute",
                                                    '[card-anim="third"]',
                                                    { relationship: "none", firstMatchOnly: !1 },
                                                ],
                                            ],
                                        ],
                                        timelineIds: ["t-e7203afc"],
                                        deleted: !1,
                                    },
                                    {
                                        id: "i-cd483851",
                                        scope: { type: "pages", value: ["69b836e6bafbba4fa18158b3"] },
                                        triggers: [
                                            [
                                                "wf:scroll",
                                                {
                                                    controlType: "scroll",
                                                    scrollTriggerConfig: {
                                                        clamp: !0,
                                                        start: "top 90%",
                                                        end: "bottom top",
                                                        scrub: null,
                                                        enter: "play",
                                                        leave: "none",
                                                        enterBack: "none",
                                                        leaveBack: "none",
                                                    },
                                                },
                                                [
                                                    "wf:attribute",
                                                    '[card-anim="fourth"]',
                                                    { relationship: "none", firstMatchOnly: !1 },
                                                ],
                                            ],
                                        ],
                                        timelineIds: ["t-0bab27e6"],
                                        deleted: !1,
                                    },
                                ],
                                [
                                    {
                                        id: "t-7f9ec524",
                                        deleted: !1,
                                        actions: [
                                            {
                                                id: "ta-41ebba72",
                                                targets: [
                                                    [
                                                        "wf:trigger-only",
                                                        "",
                                                        { relationship: "none", firstMatchOnly: !1 },
                                                    ],
                                                ],
                                                timing: { duration: 1, position: 0, ease: 11 },
                                                tt: 2,
                                                properties: {
                                                    "wf:transform": { scale: [0.75, 1], opacity: ["0%", "100%"] },
                                                },
                                            },
                                        ],
                                    },
                                    {
                                        id: "t-8b4e7338",
                                        deleted: !1,
                                        actions: [
                                            {
                                                id: "ta-80f261c1",
                                                targets: [
                                                    [
                                                        "wf:attribute",
                                                        '[navbar="item"]',
                                                        { relationship: "none", firstMatchOnly: !1 },
                                                    ],
                                                ],
                                                timing: {
                                                    duration: 0.35,
                                                    position: 0,
                                                    stagger: { amount: 0.35, from: "center" },
                                                    ease: 29,
                                                },
                                                tt: 2,
                                                properties: { "wf:transform": { scale: [0, 1] } },
                                            },
                                        ],
                                    },
                                    {
                                        id: "t-e3aa2d5e",
                                        deleted: !1,
                                        actions: [
                                            {
                                                id: "ta-86a93751",
                                                targets: [
                                                    [
                                                        "wf:trigger-only",
                                                        "",
                                                        { relationship: "none", firstMatchOnly: !1 },
                                                    ],
                                                ],
                                                timing: { position: 0.1, stagger: { amount: 0.1 }, ease: 5 },
                                                tt: 1,
                                                properties: {
                                                    "wf:transform": { opacity: ["0%", null], yPercent: [100, null] },
                                                },
                                                splitText: { type: "words", mask: "words" },
                                            },
                                        ],
                                    },
                                    {
                                        id: "t-0698b1b4",
                                        deleted: !1,
                                        actions: [
                                            {
                                                id: "ta-451239a6",
                                                targets: [
                                                    [
                                                        "wf:trigger-only",
                                                        "",
                                                        { relationship: "none", firstMatchOnly: !1 },
                                                    ],
                                                ],
                                                timing: { position: 0, ease: 5 },
                                                tt: 1,
                                                properties: {
                                                    "wf:transform": { opacity: ["0%", null], yPercent: ["150%", null] },
                                                },
                                            },
                                        ],
                                    },
                                    {
                                        id: "t-8b2dc450",
                                        deleted: !1,
                                        actions: [
                                            {
                                                id: "ta-9a9a7881",
                                                targets: [
                                                    [
                                                        "wf:trigger-only",
                                                        "",
                                                        { relationship: "none", firstMatchOnly: !1 },
                                                    ],
                                                ],
                                                timing: {
                                                    duration: 0.25,
                                                    position: 0.2,
                                                    stagger: { amount: 0.1 },
                                                    ease: 5,
                                                },
                                                tt: 1,
                                                properties: {
                                                    "wf:transform": { opacity: ["0%", null], yPercent: [100, null] },
                                                },
                                                splitText: { type: "lines", mask: "lines" },
                                            },
                                        ],
                                    },
                                    {
                                        id: "t-48c392b9",
                                        deleted: !1,
                                        actions: [
                                            {
                                                id: "ta-8a04d20b",
                                                targets: [
                                                    [
                                                        "wf:trigger-only",
                                                        "",
                                                        { relationship: "none", firstMatchOnly: !1 },
                                                    ],
                                                ],
                                                timing: {
                                                    duration: 0.8,
                                                    stagger: { amount: 0.2, from: "center" },
                                                    ease: 2,
                                                },
                                                tt: 2,
                                                properties: {
                                                    "wf:transform": { opacity: ["0%", "100%"], scale: [0.9, 1] },
                                                },
                                            },
                                        ],
                                    },
                                    {
                                        id: "t-ffc8dd18",
                                        deleted: !1,
                                        actions: [
                                            {
                                                id: "ta-35e3f18b",
                                                targets: [
                                                    [
                                                        "wf:class",
                                                        ["blog-slide"],
                                                        {
                                                            relationship: "within",
                                                            filterBy: ["wf:trigger-only", ""],
                                                            firstMatchOnly: !1,
                                                        },
                                                    ],
                                                ],
                                                timing: {
                                                    duration: 1,
                                                    position: 0.6,
                                                    stagger: { amount: 0.1 },
                                                    ease: 8,
                                                },
                                                tt: 2,
                                                properties: {
                                                    "wf:transform": {
                                                        opacity: ["0%", "100%"],
                                                        y: ["20%", "0px"],
                                                        scale: [0.9, 1],
                                                    },
                                                },
                                            },
                                        ],
                                    },
                                    {
                                        id: "t-f9e5a659",
                                        deleted: !1,
                                        actions: [
                                            {
                                                id: "ta-0c5a7778",
                                                targets: [
                                                    [
                                                        "wf:selector",
                                                        "[button-text]",
                                                        {
                                                            relationship: "within",
                                                            filterBy: ["wf:trigger-only", ""],
                                                            firstMatchOnly: !1,
                                                        },
                                                    ],
                                                ],
                                                timing: { position: 0, stagger: { amount: 0.25 }, ease: 12 },
                                                properties: { "wf:transform": { y: [null, "-1.5rem"] } },
                                                splitText: { type: "chars" },
                                            },
                                            {
                                                id: "ta-24f9d844",
                                                targets: [
                                                    [
                                                        "wf:trigger-only",
                                                        "",
                                                        { relationship: "none", firstMatchOnly: !1 },
                                                    ],
                                                ],
                                                timing: { position: 0, ease: 30 },
                                                properties: { "wf:transform": { scale: [null, 0.95] } },
                                            },
                                        ],
                                    },
                                    {
                                        id: "t-53408adf",
                                        deleted: !1,
                                        actions: [
                                            {
                                                id: "ta-c9e5677a",
                                                targets: [
                                                    [
                                                        "wf:selector",
                                                        "[button-text]",
                                                        {
                                                            relationship: "within",
                                                            filterBy: ["wf:trigger-only", ""],
                                                            firstMatchOnly: !1,
                                                        },
                                                    ],
                                                ],
                                                timing: { position: 0, stagger: { amount: 0.2 }, ease: 12 },
                                                properties: { "wf:transform": { y: [null, "-1.5rem"] } },
                                                splitText: { type: "chars" },
                                            },
                                            {
                                                id: "ta-16b3cbb7",
                                                targets: [
                                                    [
                                                        "wf:trigger-only",
                                                        "",
                                                        { relationship: "none", firstMatchOnly: !1 },
                                                    ],
                                                ],
                                                timing: { position: 0, ease: 30 },
                                                properties: { "wf:transform": { scale: [null, 0.96] } },
                                            },
                                            {
                                                id: "ta-0f889059",
                                                targets: [
                                                    [
                                                        "wf:selector",
                                                        "[button-icon]",
                                                        { relationship: "none", firstMatchOnly: !1 },
                                                    ],
                                                ],
                                                timing: { position: 0, ease: 12 },
                                                properties: { "wf:transform": { x: [null, "1.5rem"] } },
                                            },
                                        ],
                                    },
                                    {
                                        id: "t-22140e7d",
                                        deleted: !1,
                                        actions: [
                                            {
                                                id: "ta-a69f5a59",
                                                targets: [
                                                    [
                                                        "wf:attribute",
                                                        '[animation="tag-hero"]',
                                                        { relationship: "none", firstMatchOnly: !1 },
                                                    ],
                                                ],
                                                timing: { duration: 0.35, position: 0, ease: 5 },
                                                tt: 1,
                                                properties: {
                                                    "wf:transform": { opacity: ["0%", null], y: ["50%", null] },
                                                },
                                            },
                                            {
                                                id: "ta-8c91fe12",
                                                targets: [
                                                    [
                                                        "wf:attribute",
                                                        '[animation="heading"]',
                                                        { relationship: "none", firstMatchOnly: !1 },
                                                    ],
                                                ],
                                                timing: { position: 0.1, stagger: { amount: 0.1 }, ease: 11 },
                                                tt: 1,
                                                properties: {
                                                    "wf:transform": { opacity: ["0%", null], y: ["50%", null] },
                                                },
                                                splitText: { type: "words", mask: "words" },
                                            },
                                            {
                                                id: "ta-6a4cbd98",
                                                targets: [
                                                    [
                                                        "wf:attribute",
                                                        '[animation="text"]',
                                                        { relationship: "none", firstMatchOnly: !1 },
                                                    ],
                                                ],
                                                timing: { position: 0.25, stagger: { amount: 0.1 }, ease: 5 },
                                                tt: 1,
                                                properties: {
                                                    "wf:transform": { opacity: ["0%", null], y: ["50%", null] },
                                                },
                                                splitText: { type: "lines", mask: "lines" },
                                            },
                                            {
                                                id: "ta-d2317a54",
                                                targets: [
                                                    [
                                                        "wf:any-element",
                                                        "*",
                                                        {
                                                            relationship: "direct-child-of",
                                                            filterBy: ["wf:attribute", '[animation="buttons"]'],
                                                            firstMatchOnly: !1,
                                                        },
                                                    ],
                                                ],
                                                timing: {
                                                    position: 0.35,
                                                    stagger: { amount: 0.1, from: "start" },
                                                    ease: 5,
                                                },
                                                tt: 2,
                                                properties: {
                                                    "wf:transform": { opacity: ["0%", "100%"], y: ["50%", "0px"] },
                                                },
                                            },
                                            {
                                                id: "ta-98a4bab9",
                                                targets: [
                                                    [
                                                        "wf:attribute",
                                                        '[animation="rate"]',
                                                        { relationship: "none", firstMatchOnly: !1 },
                                                    ],
                                                ],
                                                timing: { position: 0.5 },
                                                tt: 2,
                                                properties: {
                                                    "wf:transform": { opacity: ["0%", "100%"], y: ["50%", "0%"] },
                                                },
                                            },
                                            {
                                                id: "ta-d70b9740",
                                                targets: [
                                                    [
                                                        "wf:attribute",
                                                        '[animation="imgs"]',
                                                        { relationship: "none", firstMatchOnly: !1 },
                                                    ],
                                                ],
                                                timing: {
                                                    duration: 0.8,
                                                    position: 0.2,
                                                    stagger: { amount: 0.2, from: "center" },
                                                    ease: 5,
                                                },
                                                tt: 2,
                                                properties: {
                                                    "wf:transform": { opacity: ["0%", "100%"], scale: [0.5, 1] },
                                                },
                                            },
                                        ],
                                    },
                                    {
                                        id: "t-ca41ca93",
                                        deleted: !1,
                                        actions: [
                                            {
                                                id: "ta-50f20a21",
                                                targets: [
                                                    [
                                                        "wf:attribute",
                                                        '[card-anim="fw-img"]',
                                                        {
                                                            relationship: "within",
                                                            filterBy: ["wf:trigger-only", ""],
                                                            firstMatchOnly: !1,
                                                        },
                                                    ],
                                                ],
                                                timing: { duration: 0.9, position: 0, ease: 8 },
                                                tt: 2,
                                                properties: {
                                                    "wf:transform": {
                                                        opacity: ["1%", "100%"],
                                                        y: ["10rem", "0px"],
                                                        scale: [0.8, 1],
                                                        transformOrigin: "50% 100%",
                                                    },
                                                },
                                            },
                                            {
                                                id: "ta-b963f2ca",
                                                targets: [
                                                    [
                                                        "wf:attribute",
                                                        '[card-anim="fw-card"]',
                                                        {
                                                            relationship: "within",
                                                            filterBy: ["wf:trigger-only", ""],
                                                            firstMatchOnly: !1,
                                                        },
                                                    ],
                                                ],
                                                timing: { duration: 0.6, position: 0.3, ease: 8 },
                                                tt: 2,
                                                properties: {
                                                    "wf:transform": {
                                                        opacity: ["0%", "100%"],
                                                        scale: [0.7, 1],
                                                        y: ["16px", "0px"],
                                                    },
                                                },
                                            },
                                        ],
                                    },
                                    {
                                        id: "t-e7203afc",
                                        deleted: !1,
                                        actions: [
                                            {
                                                id: "ta-15d9d59f",
                                                targets: [
                                                    [
                                                        "wf:attribute",
                                                        '[card-anim="fg-card"]',
                                                        {
                                                            relationship: "within",
                                                            filterBy: ["wf:trigger-only", ""],
                                                            firstMatchOnly: !1,
                                                        },
                                                    ],
                                                ],
                                                timing: { duration: 1, position: 0, ease: 8 },
                                                tt: 2,
                                                properties: {
                                                    "wf:transform": { opacity: ["0%", "100%"], scale: [0.8, 1] },
                                                },
                                            },
                                        ],
                                    },
                                    {
                                        id: "t-0bab27e6",
                                        deleted: !1,
                                        actions: [
                                            {
                                                id: "ta-2479b17f",
                                                targets: [
                                                    [
                                                        "wf:attribute",
                                                        '[card-anim="ft-img"]',
                                                        {
                                                            relationship: "within",
                                                            filterBy: ["wf:trigger-only", ""],
                                                            firstMatchOnly: !1,
                                                        },
                                                    ],
                                                ],
                                                timing: { duration: 1, position: 0, ease: 8 },
                                                tt: 2,
                                                properties: {
                                                    "wf:transform": {
                                                        opacity: ["0%", "100%"],
                                                        y: ["100%", "0%"],
                                                        scale: [0.8, 1],
                                                    },
                                                },
                                            },
                                            {
                                                id: "ta-d47b30e4",
                                                targets: [
                                                    [
                                                        "wf:attribute",
                                                        '[card-anim="ft-card"]',
                                                        {
                                                            relationship: "within",
                                                            filterBy: ["wf:trigger-only", ""],
                                                            firstMatchOnly: !1,
                                                        },
                                                    ],
                                                ],
                                                timing: { duration: 0.8, position: 0.3, ease: 8 },
                                                tt: 2,
                                                properties: {
                                                    "wf:transform": { opacity: ["0%", "100%"], scale: [0.8, 1] },
                                                },
                                            },
                                        ],
                                    },
                                ]
                            ),
                            window.dispatchEvent(new CustomEvent("__wf_ix3_ready")),
                            document.documentElement.classList.add("w-mod-ix3"));
                    });
                }
                Webflow.require("ix2").init({
                    events: {
                        "e-3": {
                            id: "e-3",
                            name: "",
                            animationType: "preset",
                            eventTypeId: "NAVBAR_OPEN",
                            action: {
                                id: "",
                                actionTypeId: "GENERAL_START_ACTION",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    actionListId: "a-16",
                                    affectedElements: {},
                                    playInReverse: !1,
                                    autoStopEventId: "e-4",
                                },
                            },
                            mediaQueries: ["main", "medium", "small", "tiny"],
                            target: {
                                id: "9edf84aa-1c78-d247-2c17-fa546717f184",
                                appliesTo: "ELEMENT",
                                styleBlockIds: [],
                            },
                            targets: [
                                { id: "9edf84aa-1c78-d247-2c17-fa546717f184", appliesTo: "ELEMENT", styleBlockIds: [] },
                            ],
                            config: {
                                loop: !1,
                                playInReverse: !1,
                                scrollOffsetValue: null,
                                scrollOffsetUnit: null,
                                delay: null,
                                direction: null,
                                effectIn: null,
                            },
                            createdOn: 0x195449462b9,
                        },
                        "e-4": {
                            id: "e-4",
                            name: "",
                            animationType: "preset",
                            eventTypeId: "NAVBAR_CLOSE",
                            action: {
                                id: "",
                                actionTypeId: "GENERAL_START_ACTION",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    actionListId: "a-17",
                                    affectedElements: {},
                                    playInReverse: !1,
                                    autoStopEventId: "e-3",
                                },
                            },
                            mediaQueries: ["main", "medium", "small", "tiny"],
                            target: {
                                id: "9edf84aa-1c78-d247-2c17-fa546717f184",
                                appliesTo: "ELEMENT",
                                styleBlockIds: [],
                            },
                            targets: [
                                { id: "9edf84aa-1c78-d247-2c17-fa546717f184", appliesTo: "ELEMENT", styleBlockIds: [] },
                            ],
                            config: {
                                loop: !1,
                                playInReverse: !1,
                                scrollOffsetValue: null,
                                scrollOffsetUnit: null,
                                delay: null,
                                direction: null,
                                effectIn: null,
                            },
                            createdOn: 0x195449462b9,
                        },
                        "e-11": {
                            id: "e-11",
                            name: "",
                            animationType: "preset",
                            eventTypeId: "MOUSE_OVER",
                            action: {
                                id: "",
                                actionTypeId: "GENERAL_START_ACTION",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    actionListId: "a-20",
                                    affectedElements: {},
                                    playInReverse: !1,
                                    autoStopEventId: "e-12",
                                },
                            },
                            mediaQueries: ["main", "medium", "small", "tiny"],
                            target: {
                                id: "69b836e6bafbba4fa18158b5|933ed1a1-8392-905a-859b-fe75811699d8",
                                appliesTo: "ELEMENT",
                                styleBlockIds: [],
                            },
                            targets: [
                                {
                                    id: "69b836e6bafbba4fa18158b5|933ed1a1-8392-905a-859b-fe75811699d8",
                                    appliesTo: "ELEMENT",
                                    styleBlockIds: [],
                                },
                            ],
                            config: {
                                loop: !1,
                                playInReverse: !1,
                                scrollOffsetValue: null,
                                scrollOffsetUnit: null,
                                delay: null,
                                direction: null,
                                effectIn: null,
                            },
                            createdOn: 0x193c75fe524,
                        },
                        "e-12": {
                            id: "e-12",
                            name: "",
                            animationType: "preset",
                            eventTypeId: "MOUSE_OUT",
                            action: {
                                id: "",
                                actionTypeId: "GENERAL_START_ACTION",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    actionListId: "a-21",
                                    affectedElements: {},
                                    playInReverse: !1,
                                    autoStopEventId: "e-11",
                                },
                            },
                            mediaQueries: ["main", "medium", "small", "tiny"],
                            target: {
                                id: "69b836e6bafbba4fa18158b5|933ed1a1-8392-905a-859b-fe75811699d8",
                                appliesTo: "ELEMENT",
                                styleBlockIds: [],
                            },
                            targets: [
                                {
                                    id: "69b836e6bafbba4fa18158b5|933ed1a1-8392-905a-859b-fe75811699d8",
                                    appliesTo: "ELEMENT",
                                    styleBlockIds: [],
                                },
                            ],
                            config: {
                                loop: !1,
                                playInReverse: !1,
                                scrollOffsetValue: null,
                                scrollOffsetUnit: null,
                                delay: null,
                                direction: null,
                                effectIn: null,
                            },
                            createdOn: 0x193c75fe524,
                        },
                        "e-13": {
                            id: "e-13",
                            name: "",
                            animationType: "custom",
                            eventTypeId: "PAGE_SCROLL_UP",
                            action: {
                                id: "",
                                actionTypeId: "GENERAL_START_ACTION",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    actionListId: "a-23",
                                    affectedElements: {},
                                    playInReverse: !1,
                                    autoStopEventId: "e-14",
                                },
                            },
                            mediaQueries: ["main"],
                            target: { id: "69b836e6bafbba4fa18158b3", appliesTo: "PAGE", styleBlockIds: [] },
                            targets: [{ id: "69b836e6bafbba4fa18158b3", appliesTo: "PAGE", styleBlockIds: [] }],
                            config: {
                                loop: !1,
                                playInReverse: !1,
                                scrollOffsetValue: 0,
                                scrollOffsetUnit: "%",
                                delay: null,
                                direction: null,
                                effectIn: null,
                            },
                            createdOn: 0x19547aaf3c8,
                        },
                        "e-14": {
                            id: "e-14",
                            name: "",
                            animationType: "custom",
                            eventTypeId: "PAGE_SCROLL_DOWN",
                            action: {
                                id: "",
                                actionTypeId: "GENERAL_START_ACTION",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    actionListId: "a-22",
                                    affectedElements: {},
                                    playInReverse: !1,
                                    autoStopEventId: "e-13",
                                },
                            },
                            mediaQueries: ["main"],
                            target: { id: "69b836e6bafbba4fa18158b3", appliesTo: "PAGE", styleBlockIds: [] },
                            targets: [{ id: "69b836e6bafbba4fa18158b3", appliesTo: "PAGE", styleBlockIds: [] }],
                            config: {
                                loop: !1,
                                playInReverse: !1,
                                scrollOffsetValue: 0,
                                scrollOffsetUnit: "%",
                                delay: null,
                                direction: null,
                                effectIn: null,
                            },
                            createdOn: 0x19547aaf3c8,
                        },
                        "e-15": {
                            id: "e-15",
                            name: "",
                            animationType: "custom",
                            eventTypeId: "DROPDOWN_OPEN",
                            action: {
                                id: "",
                                actionTypeId: "GENERAL_START_ACTION",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    actionListId: "a-24",
                                    affectedElements: {},
                                    playInReverse: !1,
                                    autoStopEventId: "e-16",
                                },
                            },
                            mediaQueries: ["main", "medium", "small", "tiny"],
                            target: {
                                id: "9edf84aa-1c78-d247-2c17-fa546717f193",
                                appliesTo: "ELEMENT",
                                styleBlockIds: [],
                            },
                            targets: [
                                { id: "9edf84aa-1c78-d247-2c17-fa546717f193", appliesTo: "ELEMENT", styleBlockIds: [] },
                            ],
                            config: {
                                loop: !1,
                                playInReverse: !1,
                                scrollOffsetValue: null,
                                scrollOffsetUnit: null,
                                delay: null,
                                direction: null,
                                effectIn: null,
                            },
                            createdOn: 0x1946c19f89d,
                        },
                        "e-16": {
                            id: "e-16",
                            name: "",
                            animationType: "custom",
                            eventTypeId: "DROPDOWN_CLOSE",
                            action: {
                                id: "",
                                actionTypeId: "GENERAL_START_ACTION",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    actionListId: "a-25",
                                    affectedElements: {},
                                    playInReverse: !1,
                                    autoStopEventId: "e-15",
                                },
                            },
                            mediaQueries: ["main", "medium", "small", "tiny"],
                            target: {
                                id: "9edf84aa-1c78-d247-2c17-fa546717f193",
                                appliesTo: "ELEMENT",
                                styleBlockIds: [],
                            },
                            targets: [
                                { id: "9edf84aa-1c78-d247-2c17-fa546717f193", appliesTo: "ELEMENT", styleBlockIds: [] },
                            ],
                            config: {
                                loop: !1,
                                playInReverse: !1,
                                scrollOffsetValue: null,
                                scrollOffsetUnit: null,
                                delay: null,
                                direction: null,
                                effectIn: null,
                            },
                            createdOn: 0x1946c19f8a1,
                        },
                        "e-17": {
                            id: "e-17",
                            name: "",
                            animationType: "preset",
                            eventTypeId: "SCROLL_INTO_VIEW",
                            action: {
                                id: "",
                                actionTypeId: "GENERAL_START_ACTION",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    actionListId: "a",
                                    affectedElements: {},
                                    playInReverse: !1,
                                    autoStopEventId: "e-18",
                                },
                            },
                            mediaQueries: ["main", "medium", "small", "tiny"],
                            target: {
                                id: "ee86fbd3-4f7c-9092-8534-0f06847bbda4",
                                appliesTo: "ELEMENT",
                                styleBlockIds: [],
                            },
                            targets: [
                                { id: "ee86fbd3-4f7c-9092-8534-0f06847bbda4", appliesTo: "ELEMENT", styleBlockIds: [] },
                            ],
                            config: {
                                loop: !1,
                                playInReverse: !1,
                                scrollOffsetValue: 10,
                                scrollOffsetUnit: "%",
                                delay: null,
                                direction: null,
                                effectIn: null,
                            },
                            createdOn: 0x1935b2083c7,
                        },
                        "e-19": {
                            id: "e-19",
                            name: "",
                            animationType: "custom",
                            eventTypeId: "SCROLL_INTO_VIEW",
                            action: {
                                id: "",
                                actionTypeId: "GENERAL_START_ACTION",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    actionListId: "a-29",
                                    affectedElements: {},
                                    playInReverse: !1,
                                    autoStopEventId: "e-20",
                                },
                            },
                            mediaQueries: ["main", "medium", "small", "tiny"],
                            target: {
                                id: "69b836e6bafbba4fa18158b6|32eadc24-e391-a089-abe0-fb5b6627c9ed",
                                appliesTo: "ELEMENT",
                                styleBlockIds: [],
                            },
                            targets: [
                                {
                                    id: "69b836e6bafbba4fa18158b6|32eadc24-e391-a089-abe0-fb5b6627c9ed",
                                    appliesTo: "ELEMENT",
                                    styleBlockIds: [],
                                },
                            ],
                            config: {
                                loop: !1,
                                playInReverse: !1,
                                scrollOffsetValue: 0,
                                scrollOffsetUnit: "%",
                                delay: null,
                                direction: null,
                                effectIn: null,
                            },
                            createdOn: 0x198398c1ee8,
                        },
                        "e-23": {
                            id: "e-23",
                            name: "",
                            animationType: "custom",
                            eventTypeId: "SCROLL_INTO_VIEW",
                            action: {
                                id: "",
                                actionTypeId: "GENERAL_START_ACTION",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    actionListId: "a-31",
                                    affectedElements: {},
                                    playInReverse: !1,
                                    autoStopEventId: "e-24",
                                },
                            },
                            mediaQueries: ["main", "medium", "small", "tiny"],
                            target: {
                                id: "69b836e6bafbba4fa18158b3|35a9e278-5c55-0735-20f6-eb01e0f55cea",
                                appliesTo: "ELEMENT",
                                styleBlockIds: [],
                            },
                            targets: [
                                {
                                    id: "69b836e6bafbba4fa18158b3|35a9e278-5c55-0735-20f6-eb01e0f55cea",
                                    appliesTo: "ELEMENT",
                                    styleBlockIds: [],
                                },
                            ],
                            config: {
                                loop: !0,
                                playInReverse: !1,
                                scrollOffsetValue: 0,
                                scrollOffsetUnit: "%",
                                delay: null,
                                direction: null,
                                effectIn: null,
                            },
                            createdOn: 0x19cfd122477,
                        },
                        "e-25": {
                            id: "e-25",
                            name: "",
                            animationType: "custom",
                            eventTypeId: "SCROLL_INTO_VIEW",
                            action: {
                                id: "",
                                actionTypeId: "GENERAL_START_ACTION",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    actionListId: "a-31",
                                    affectedElements: {},
                                    playInReverse: !1,
                                    autoStopEventId: "e-26",
                                },
                            },
                            mediaQueries: ["main", "medium", "small", "tiny"],
                            target: {
                                id: "69b836e6bafbba4fa18158b3|8c35069d-62e1-0024-bf9c-6b85b04b19c8",
                                appliesTo: "ELEMENT",
                                styleBlockIds: [],
                            },
                            targets: [
                                {
                                    id: "69b836e6bafbba4fa18158b3|8c35069d-62e1-0024-bf9c-6b85b04b19c8",
                                    appliesTo: "ELEMENT",
                                    styleBlockIds: [],
                                },
                            ],
                            config: {
                                loop: !0,
                                playInReverse: !1,
                                scrollOffsetValue: 0,
                                scrollOffsetUnit: "%",
                                delay: null,
                                direction: null,
                                effectIn: null,
                            },
                            createdOn: 0x19cfd8de6e7,
                        },
                        "e-27": {
                            id: "e-27",
                            name: "",
                            animationType: "custom",
                            eventTypeId: "MOUSE_OVER",
                            action: {
                                id: "",
                                actionTypeId: "GENERAL_START_ACTION",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    actionListId: "a-32",
                                    affectedElements: {},
                                    playInReverse: !1,
                                    autoStopEventId: "e-28",
                                },
                            },
                            mediaQueries: ["main"],
                            target: {
                                id: "69b836e6bafbba4fa18158b3|977fa247-6786-3808-f033-e75cafc0a8f6",
                                appliesTo: "ELEMENT",
                                styleBlockIds: [],
                            },
                            targets: [
                                {
                                    id: "69b836e6bafbba4fa18158b3|977fa247-6786-3808-f033-e75cafc0a8f6",
                                    appliesTo: "ELEMENT",
                                    styleBlockIds: [],
                                },
                            ],
                            config: {
                                loop: !1,
                                playInReverse: !1,
                                scrollOffsetValue: null,
                                scrollOffsetUnit: null,
                                delay: null,
                                direction: null,
                                effectIn: null,
                            },
                            createdOn: 0x19d05e6d0f5,
                        },
                        "e-28": {
                            id: "e-28",
                            name: "",
                            animationType: "custom",
                            eventTypeId: "MOUSE_OUT",
                            action: {
                                id: "",
                                actionTypeId: "GENERAL_START_ACTION",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    actionListId: "a-33",
                                    affectedElements: {},
                                    playInReverse: !1,
                                    autoStopEventId: "e-27",
                                },
                            },
                            mediaQueries: ["main"],
                            target: {
                                id: "69b836e6bafbba4fa18158b3|977fa247-6786-3808-f033-e75cafc0a8f6",
                                appliesTo: "ELEMENT",
                                styleBlockIds: [],
                            },
                            targets: [
                                {
                                    id: "69b836e6bafbba4fa18158b3|977fa247-6786-3808-f033-e75cafc0a8f6",
                                    appliesTo: "ELEMENT",
                                    styleBlockIds: [],
                                },
                            ],
                            config: {
                                loop: !1,
                                playInReverse: !1,
                                scrollOffsetValue: null,
                                scrollOffsetUnit: null,
                                delay: null,
                                direction: null,
                                effectIn: null,
                            },
                            createdOn: 0x19d05e6d0f5,
                        },
                        "e-29": {
                            id: "e-29",
                            name: "",
                            animationType: "custom",
                            eventTypeId: "MOUSE_OVER",
                            action: {
                                id: "",
                                actionTypeId: "GENERAL_START_ACTION",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    actionListId: "a-37",
                                    affectedElements: {},
                                    playInReverse: !1,
                                    autoStopEventId: "e-30",
                                },
                            },
                            mediaQueries: ["main"],
                            target: {
                                id: "69b836e6bafbba4fa18158b3|724479c6-55dd-2795-4b31-dacb86a795f9",
                                appliesTo: "ELEMENT",
                                styleBlockIds: [],
                            },
                            targets: [
                                {
                                    id: "69b836e6bafbba4fa18158b3|724479c6-55dd-2795-4b31-dacb86a795f9",
                                    appliesTo: "ELEMENT",
                                    styleBlockIds: [],
                                },
                            ],
                            config: {
                                loop: !1,
                                playInReverse: !1,
                                scrollOffsetValue: null,
                                scrollOffsetUnit: null,
                                delay: null,
                                direction: null,
                                effectIn: null,
                            },
                            createdOn: 0x19d0aab3d38,
                        },
                        "e-31": {
                            id: "e-31",
                            name: "",
                            animationType: "custom",
                            eventTypeId: "MOUSE_OVER",
                            action: {
                                id: "",
                                actionTypeId: "GENERAL_START_ACTION",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    actionListId: "a-35",
                                    affectedElements: {},
                                    playInReverse: !1,
                                    autoStopEventId: "e-32",
                                },
                            },
                            mediaQueries: ["main", "medium", "small", "tiny"],
                            target: {
                                id: "69b836e6bafbba4fa18158b3|8b3ddb92-e629-df13-fa64-8ec4c2f3bb18",
                                appliesTo: "ELEMENT",
                                styleBlockIds: [],
                            },
                            targets: [
                                {
                                    id: "69b836e6bafbba4fa18158b3|8b3ddb92-e629-df13-fa64-8ec4c2f3bb18",
                                    appliesTo: "ELEMENT",
                                    styleBlockIds: [],
                                },
                            ],
                            config: {
                                loop: !1,
                                playInReverse: !1,
                                scrollOffsetValue: null,
                                scrollOffsetUnit: null,
                                delay: null,
                                direction: null,
                                effectIn: null,
                            },
                            createdOn: 0x19d0aaf70ed,
                        },
                        "e-34": {
                            id: "e-34",
                            name: "",
                            animationType: "preset",
                            eventTypeId: "MOUSE_OUT",
                            action: {
                                id: "",
                                actionTypeId: "GENERAL_START_ACTION",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    actionListId: "a-36",
                                    affectedElements: {},
                                    playInReverse: !1,
                                    autoStopEventId: "e-33",
                                },
                            },
                            mediaQueries: ["main"],
                            target: {
                                id: "69b836e6bafbba4fa18158b3|34aabf06-cd2b-4497-a93c-1b0c579a9936",
                                appliesTo: "ELEMENT",
                                styleBlockIds: [],
                            },
                            targets: [
                                {
                                    id: "69b836e6bafbba4fa18158b3|34aabf06-cd2b-4497-a93c-1b0c579a9936",
                                    appliesTo: "ELEMENT",
                                    styleBlockIds: [],
                                },
                            ],
                            config: {
                                loop: !1,
                                playInReverse: !1,
                                scrollOffsetValue: null,
                                scrollOffsetUnit: null,
                                delay: null,
                                direction: null,
                                effectIn: null,
                            },
                            createdOn: 0x19c8c56f796,
                        },
                        "e-35": {
                            id: "e-35",
                            name: "",
                            animationType: "preset",
                            eventTypeId: "MOUSE_OVER",
                            action: {
                                id: "",
                                actionTypeId: "GENERAL_START_ACTION",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    actionListId: "a-37",
                                    affectedElements: {},
                                    playInReverse: !1,
                                    autoStopEventId: "e-36",
                                },
                            },
                            mediaQueries: ["main"],
                            target: {
                                id: "69b836e6bafbba4fa18158b3|34aabf06-cd2b-4497-a93c-1b0c579a9937",
                                appliesTo: "ELEMENT",
                                styleBlockIds: [],
                            },
                            targets: [
                                {
                                    id: "69b836e6bafbba4fa18158b3|34aabf06-cd2b-4497-a93c-1b0c579a9937",
                                    appliesTo: "ELEMENT",
                                    styleBlockIds: [],
                                },
                            ],
                            config: {
                                loop: !1,
                                playInReverse: !1,
                                scrollOffsetValue: null,
                                scrollOffsetUnit: null,
                                delay: null,
                                direction: null,
                                effectIn: null,
                            },
                            createdOn: 0x19c8c56f796,
                        },
                        "e-37": {
                            id: "e-37",
                            name: "",
                            animationType: "preset",
                            eventTypeId: "MOUSE_OVER",
                            action: {
                                id: "",
                                actionTypeId: "GENERAL_START_ACTION",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    actionListId: "a-38",
                                    affectedElements: {},
                                    playInReverse: !1,
                                    autoStopEventId: "e-209",
                                },
                            },
                            mediaQueries: ["main"],
                            target: {
                                id: "69b836e6bafbba4fa18158b3|34aabf06-cd2b-4497-a93c-1b0c579a993d",
                                appliesTo: "ELEMENT",
                                styleBlockIds: [],
                            },
                            targets: [
                                {
                                    id: "69b836e6bafbba4fa18158b3|34aabf06-cd2b-4497-a93c-1b0c579a993d",
                                    appliesTo: "ELEMENT",
                                    styleBlockIds: [],
                                },
                            ],
                            config: {
                                loop: !1,
                                playInReverse: !1,
                                scrollOffsetValue: null,
                                scrollOffsetUnit: null,
                                delay: null,
                                direction: null,
                                effectIn: null,
                            },
                            createdOn: 0x19c8c56f796,
                        },
                        "e-39": {
                            id: "e-39",
                            name: "",
                            animationType: "preset",
                            eventTypeId: "MOUSE_OVER",
                            action: {
                                id: "",
                                actionTypeId: "GENERAL_START_ACTION",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    actionListId: "a-39",
                                    affectedElements: {},
                                    playInReverse: !1,
                                    autoStopEventId: "e-40",
                                },
                            },
                            mediaQueries: ["main"],
                            target: {
                                id: "69b836e6bafbba4fa18158b3|34aabf06-cd2b-4497-a93c-1b0c579a9943",
                                appliesTo: "ELEMENT",
                                styleBlockIds: [],
                            },
                            targets: [
                                {
                                    id: "69b836e6bafbba4fa18158b3|34aabf06-cd2b-4497-a93c-1b0c579a9943",
                                    appliesTo: "ELEMENT",
                                    styleBlockIds: [],
                                },
                            ],
                            config: {
                                loop: !1,
                                playInReverse: !1,
                                scrollOffsetValue: null,
                                scrollOffsetUnit: null,
                                delay: null,
                                direction: null,
                                effectIn: null,
                            },
                            createdOn: 0x19c8c56f796,
                        },
                        "e-41": {
                            id: "e-41",
                            name: "",
                            animationType: "preset",
                            eventTypeId: "MOUSE_OVER",
                            action: {
                                id: "",
                                actionTypeId: "GENERAL_START_ACTION",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    actionListId: "a-39",
                                    affectedElements: {},
                                    playInReverse: !1,
                                    autoStopEventId: "e-42",
                                },
                            },
                            mediaQueries: ["main"],
                            target: {
                                id: "69b836e6bafbba4fa18158b3|bc2aebe1-a64b-48c7-99b8-3ee41a336940",
                                appliesTo: "ELEMENT",
                                styleBlockIds: [],
                            },
                            targets: [
                                {
                                    id: "69b836e6bafbba4fa18158b3|bc2aebe1-a64b-48c7-99b8-3ee41a336940",
                                    appliesTo: "ELEMENT",
                                    styleBlockIds: [],
                                },
                            ],
                            config: {
                                loop: !1,
                                playInReverse: !1,
                                scrollOffsetValue: null,
                                scrollOffsetUnit: null,
                                delay: null,
                                direction: null,
                                effectIn: null,
                            },
                            createdOn: 0x19d23ee1be1,
                        },
                        "e-43": {
                            id: "e-43",
                            name: "",
                            animationType: "preset",
                            eventTypeId: "MOUSE_OVER",
                            action: {
                                id: "",
                                actionTypeId: "GENERAL_START_ACTION",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    actionListId: "a-38",
                                    affectedElements: {},
                                    playInReverse: !1,
                                    autoStopEventId: "e-44",
                                },
                            },
                            mediaQueries: ["main"],
                            target: {
                                id: "69b836e6bafbba4fa18158b3|23d654ab-887d-3c2f-b31b-04dd417edb9c",
                                appliesTo: "ELEMENT",
                                styleBlockIds: [],
                            },
                            targets: [
                                {
                                    id: "69b836e6bafbba4fa18158b3|23d654ab-887d-3c2f-b31b-04dd417edb9c",
                                    appliesTo: "ELEMENT",
                                    styleBlockIds: [],
                                },
                            ],
                            config: {
                                loop: !1,
                                playInReverse: !1,
                                scrollOffsetValue: null,
                                scrollOffsetUnit: null,
                                delay: null,
                                direction: null,
                                effectIn: null,
                            },
                            createdOn: 0x19d23ee1c7f,
                        },
                        "e-46": {
                            id: "e-46",
                            name: "",
                            animationType: "custom",
                            eventTypeId: "MOUSE_OUT",
                            action: {
                                id: "",
                                actionTypeId: "GENERAL_START_ACTION",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    actionListId: "a-36",
                                    affectedElements: {},
                                    playInReverse: !1,
                                    autoStopEventId: "e-45",
                                },
                            },
                            mediaQueries: ["main"],
                            target: {
                                id: "69b836e6bafbba4fa18158b3|8528b0da-d204-e725-9c69-d99dd986493a",
                                appliesTo: "ELEMENT",
                                styleBlockIds: [],
                            },
                            targets: [
                                {
                                    id: "69b836e6bafbba4fa18158b3|8528b0da-d204-e725-9c69-d99dd986493a",
                                    appliesTo: "ELEMENT",
                                    styleBlockIds: [],
                                },
                            ],
                            config: {
                                loop: !1,
                                playInReverse: !1,
                                scrollOffsetValue: null,
                                scrollOffsetUnit: null,
                                delay: null,
                                direction: null,
                                effectIn: null,
                            },
                            createdOn: 0x19d2402f52c,
                        },
                        "e-49": {
                            id: "e-49",
                            name: "",
                            animationType: "preset",
                            eventTypeId: "SCROLL_INTO_VIEW",
                            action: {
                                id: "",
                                actionTypeId: "SLIDE_EFFECT",
                                instant: !1,
                                config: { actionListId: "slideInBottom", autoStopEventId: "e-50" },
                            },
                            mediaQueries: ["main", "medium", "small", "tiny"],
                            target: {
                                id: "69b836e6bafbba4fa18158b3|8c35069d-62e1-0024-bf9c-6b85b04b19c8",
                                appliesTo: "ELEMENT",
                                styleBlockIds: [],
                            },
                            targets: [
                                {
                                    id: "69b836e6bafbba4fa18158b3|8c35069d-62e1-0024-bf9c-6b85b04b19c8",
                                    appliesTo: "ELEMENT",
                                    styleBlockIds: [],
                                },
                            ],
                            config: {
                                loop: !1,
                                playInReverse: !1,
                                scrollOffsetValue: 10,
                                scrollOffsetUnit: "%",
                                delay: 0.2,
                                direction: "BOTTOM",
                                effectIn: !0,
                            },
                            createdOn: 0x19d2e2b6d58,
                        },
                        "e-51": {
                            id: "e-51",
                            name: "",
                            animationType: "preset",
                            eventTypeId: "SCROLL_INTO_VIEW",
                            action: {
                                id: "",
                                actionTypeId: "SLIDE_EFFECT",
                                instant: !1,
                                config: { actionListId: "slideInBottom", autoStopEventId: "e-52" },
                            },
                            mediaQueries: ["main", "medium", "small", "tiny"],
                            target: {
                                id: "69b836e6bafbba4fa18158b3|95cd7f1f-7d8d-eaea-7209-4e3ee69bb621",
                                appliesTo: "ELEMENT",
                                styleBlockIds: [],
                            },
                            targets: [
                                {
                                    id: "69b836e6bafbba4fa18158b3|95cd7f1f-7d8d-eaea-7209-4e3ee69bb621",
                                    appliesTo: "ELEMENT",
                                    styleBlockIds: [],
                                },
                            ],
                            config: {
                                loop: !1,
                                playInReverse: !1,
                                scrollOffsetValue: 10,
                                scrollOffsetUnit: "%",
                                delay: 0.1,
                                direction: "BOTTOM",
                                effectIn: !0,
                            },
                            createdOn: 0x19d2e2bd62c,
                        },
                        "e-53": {
                            id: "e-53",
                            name: "",
                            animationType: "preset",
                            eventTypeId: "SCROLL_INTO_VIEW",
                            action: {
                                id: "",
                                actionTypeId: "GENERAL_START_ACTION",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    actionListId: "a-40",
                                    affectedElements: {},
                                    playInReverse: !1,
                                    autoStopEventId: "e-54",
                                },
                            },
                            mediaQueries: ["main", "medium", "small", "tiny"],
                            target: {
                                id: "69b836e6bafbba4fa18158b3|9b06f6ae-3351-8899-060d-32f1b60ca5ac",
                                appliesTo: "ELEMENT",
                                styleBlockIds: [],
                            },
                            targets: [
                                {
                                    id: "69b836e6bafbba4fa18158b3|9b06f6ae-3351-8899-060d-32f1b60ca5ac",
                                    appliesTo: "ELEMENT",
                                    styleBlockIds: [],
                                },
                            ],
                            config: {
                                loop: !1,
                                playInReverse: !1,
                                scrollOffsetValue: 0,
                                scrollOffsetUnit: "%",
                                delay: null,
                                direction: null,
                                effectIn: null,
                            },
                            createdOn: 0x19d2be765b3,
                        },
                        "e-55": {
                            id: "e-55",
                            name: "",
                            animationType: "preset",
                            eventTypeId: "SCROLL_INTO_VIEW",
                            action: {
                                id: "",
                                actionTypeId: "GENERAL_START_ACTION",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    actionListId: "a-40",
                                    affectedElements: {},
                                    playInReverse: !1,
                                    autoStopEventId: "e-56",
                                },
                            },
                            mediaQueries: ["main", "medium", "small", "tiny"],
                            target: {
                                id: "69b836e6bafbba4fa18158b3|406b75b8-c852-8697-63ff-12f086bb4fe3",
                                appliesTo: "ELEMENT",
                                styleBlockIds: [],
                            },
                            targets: [
                                {
                                    id: "69b836e6bafbba4fa18158b3|406b75b8-c852-8697-63ff-12f086bb4fe3",
                                    appliesTo: "ELEMENT",
                                    styleBlockIds: [],
                                },
                            ],
                            config: {
                                loop: !1,
                                playInReverse: !1,
                                scrollOffsetValue: 0,
                                scrollOffsetUnit: "%",
                                delay: null,
                                direction: null,
                                effectIn: null,
                            },
                            createdOn: 0x19d2be765b3,
                        },
                        "e-61": {
                            id: "e-61",
                            name: "",
                            animationType: "preset",
                            eventTypeId: "SCROLL_INTO_VIEW",
                            action: {
                                id: "",
                                actionTypeId: "GENERAL_START_ACTION",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    actionListId: "a-40",
                                    affectedElements: {},
                                    playInReverse: !1,
                                    autoStopEventId: "e-62",
                                },
                            },
                            mediaQueries: ["main", "medium", "small", "tiny"],
                            target: {
                                id: "69b836e6bafbba4fa18158b3|9eff228a-8802-afe5-3d17-382f90c0a6bb",
                                appliesTo: "ELEMENT",
                                styleBlockIds: [],
                            },
                            targets: [
                                {
                                    id: "69b836e6bafbba4fa18158b3|9eff228a-8802-afe5-3d17-382f90c0a6bb",
                                    appliesTo: "ELEMENT",
                                    styleBlockIds: [],
                                },
                            ],
                            config: {
                                loop: !1,
                                playInReverse: !1,
                                scrollOffsetValue: 0,
                                scrollOffsetUnit: "%",
                                delay: null,
                                direction: null,
                                effectIn: null,
                            },
                            createdOn: 0x19d983c8dfa,
                        },
                        "e-63": {
                            id: "e-63",
                            name: "",
                            animationType: "preset",
                            eventTypeId: "MOUSE_OVER",
                            action: {
                                id: "",
                                actionTypeId: "GENERAL_START_ACTION",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    actionListId: "a-20",
                                    affectedElements: {},
                                    playInReverse: !1,
                                    autoStopEventId: "e-64",
                                },
                            },
                            mediaQueries: ["main", "medium", "small", "tiny"],
                            target: {
                                id: "69b836e6bafbba4fa18158b5|9fef0449-983e-673a-33d3-2a1540c76f3f",
                                appliesTo: "ELEMENT",
                                styleBlockIds: [],
                            },
                            targets: [
                                {
                                    id: "69b836e6bafbba4fa18158b5|9fef0449-983e-673a-33d3-2a1540c76f3f",
                                    appliesTo: "ELEMENT",
                                    styleBlockIds: [],
                                },
                            ],
                            config: {
                                loop: !1,
                                playInReverse: !1,
                                scrollOffsetValue: null,
                                scrollOffsetUnit: null,
                                delay: null,
                                direction: null,
                                effectIn: null,
                            },
                            createdOn: 0x19dbfa11651,
                        },
                        "e-64": {
                            id: "e-64",
                            name: "",
                            animationType: "preset",
                            eventTypeId: "MOUSE_OUT",
                            action: {
                                id: "",
                                actionTypeId: "GENERAL_START_ACTION",
                                config: {
                                    delay: 0,
                                    easing: "",
                                    duration: 0,
                                    actionListId: "a-21",
                                    affectedElements: {},
                                    playInReverse: !1,
                                    autoStopEventId: "e-63",
                                },
                            },
                            mediaQueries: ["main", "medium", "small", "tiny"],
                            target: {
                                id: "69b836e6bafbba4fa18158b5|9fef0449-983e-673a-33d3-2a1540c76f3f",
                                appliesTo: "ELEMENT",
                                styleBlockIds: [],
                            },
                            targets: [
                                {
                                    id: "69b836e6bafbba4fa18158b5|9fef0449-983e-673a-33d3-2a1540c76f3f",
                                    appliesTo: "ELEMENT",
                                    styleBlockIds: [],
                                },
                            ],
                            config: {
                                loop: !1,
                                playInReverse: !1,
                                scrollOffsetValue: null,
                                scrollOffsetUnit: null,
                                delay: null,
                                direction: null,
                                effectIn: null,
                            },
                            createdOn: 0x19dbfa11651,
                        },
                    },
                    actionLists: {
                        "a-16": {
                            id: "a-16",
                            title: "Navbar - menu opens",
                            actionItemGroups: [
                                {
                                    actionItems: [
                                        {
                                            id: "a-16-n",
                                            actionTypeId: "TRANSFORM_MOVE",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 500,
                                                target: {
                                                    useEventTarget: "CHILDREN",
                                                    selector: ".nav-button_line.is-first",
                                                    selectorGuids: [
                                                        "f1687aec-8b75-37a3-c041-1eb7452af2ab",
                                                        "f1687aec-8b75-37a3-c041-1eb7452af2ae",
                                                    ],
                                                },
                                                yValue: -350,
                                                xUnit: "PX",
                                                yUnit: "%",
                                                zUnit: "PX",
                                            },
                                        },
                                        {
                                            id: "a-16-n-2",
                                            actionTypeId: "TRANSFORM_MOVE",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 500,
                                                target: {
                                                    useEventTarget: "CHILDREN",
                                                    selector: ".nav-button_line.is-third",
                                                    selectorGuids: [
                                                        "f1687aec-8b75-37a3-c041-1eb7452af2ab",
                                                        "f1687aec-8b75-37a3-c041-1eb7452af2b0",
                                                    ],
                                                },
                                                yValue: 350,
                                                xUnit: "PX",
                                                yUnit: "%",
                                                zUnit: "PX",
                                            },
                                        },
                                    ],
                                },
                                {
                                    actionItems: [
                                        {
                                            id: "a-16-n-3",
                                            actionTypeId: "TRANSFORM_MOVE",
                                            config: {
                                                delay: 0,
                                                easing: "outQuad",
                                                duration: 250,
                                                target: {
                                                    useEventTarget: "CHILDREN",
                                                    selector: ".nav-button_line.is-first",
                                                    selectorGuids: [
                                                        "f1687aec-8b75-37a3-c041-1eb7452af2ab",
                                                        "f1687aec-8b75-37a3-c041-1eb7452af2ae",
                                                    ],
                                                },
                                                yValue: 0,
                                                xUnit: "PX",
                                                yUnit: "%",
                                                zUnit: "PX",
                                            },
                                        },
                                        {
                                            id: "a-16-n-4",
                                            actionTypeId: "TRANSFORM_MOVE",
                                            config: {
                                                delay: 0,
                                                easing: "outQuad",
                                                duration: 250,
                                                target: {
                                                    useEventTarget: "CHILDREN",
                                                    selector: ".nav-button_line.is-third",
                                                    selectorGuids: [
                                                        "f1687aec-8b75-37a3-c041-1eb7452af2ab",
                                                        "f1687aec-8b75-37a3-c041-1eb7452af2b0",
                                                    ],
                                                },
                                                yValue: 0,
                                                xUnit: "PX",
                                                yUnit: "%",
                                                zUnit: "PX",
                                            },
                                        },
                                    ],
                                },
                                {
                                    actionItems: [
                                        {
                                            id: "a-16-n-5",
                                            actionTypeId: "TRANSFORM_SCALE",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 0,
                                                target: {
                                                    useEventTarget: "CHILDREN",
                                                    selector: ".nav-button_line.is-second",
                                                    selectorGuids: [
                                                        "f1687aec-8b75-37a3-c041-1eb7452af2ab",
                                                        "f1687aec-8b75-37a3-c041-1eb7452af2af",
                                                    ],
                                                },
                                                xValue: 0,
                                                locked: !1,
                                            },
                                        },
                                    ],
                                },
                                {
                                    actionItems: [
                                        {
                                            id: "a-16-n-6",
                                            actionTypeId: "TRANSFORM_ROTATE",
                                            config: {
                                                delay: 0,
                                                easing: "outQuad",
                                                duration: 250,
                                                target: {
                                                    useEventTarget: "CHILDREN",
                                                    selector: ".nav-button_line.is-first",
                                                    selectorGuids: [
                                                        "f1687aec-8b75-37a3-c041-1eb7452af2ab",
                                                        "f1687aec-8b75-37a3-c041-1eb7452af2ae",
                                                    ],
                                                },
                                                zValue: -45,
                                                xUnit: "DEG",
                                                yUnit: "DEG",
                                                zUnit: "deg",
                                            },
                                        },
                                        {
                                            id: "a-16-n-7",
                                            actionTypeId: "TRANSFORM_ROTATE",
                                            config: {
                                                delay: 0,
                                                easing: "outQuad",
                                                duration: 250,
                                                target: {
                                                    useEventTarget: "CHILDREN",
                                                    selector: ".nav-button_line.is-third",
                                                    selectorGuids: [
                                                        "f1687aec-8b75-37a3-c041-1eb7452af2ab",
                                                        "f1687aec-8b75-37a3-c041-1eb7452af2b0",
                                                    ],
                                                },
                                                zValue: 45,
                                                xUnit: "DEG",
                                                yUnit: "DEG",
                                                zUnit: "deg",
                                            },
                                        },
                                    ],
                                },
                            ],
                            useFirstGroupAsInitialState: !0,
                            createdOn: 0x192d541e162,
                        },
                        "a-17": {
                            id: "a-17",
                            title: "Navbar - menu closes",
                            actionItemGroups: [
                                {
                                    actionItems: [
                                        {
                                            id: "a-17-n",
                                            actionTypeId: "TRANSFORM_ROTATE",
                                            config: {
                                                delay: 0,
                                                easing: "outQuad",
                                                duration: 250,
                                                target: {
                                                    useEventTarget: "CHILDREN",
                                                    selector: ".nav-button_line.is-first",
                                                    selectorGuids: [
                                                        "f1687aec-8b75-37a3-c041-1eb7452af2ab",
                                                        "f1687aec-8b75-37a3-c041-1eb7452af2ae",
                                                    ],
                                                },
                                                zValue: 0,
                                                xUnit: "DEG",
                                                yUnit: "DEG",
                                                zUnit: "deg",
                                            },
                                        },
                                        {
                                            id: "a-17-n-2",
                                            actionTypeId: "TRANSFORM_ROTATE",
                                            config: {
                                                delay: 0,
                                                easing: "outQuad",
                                                duration: 250,
                                                target: {
                                                    useEventTarget: "CHILDREN",
                                                    selector: ".nav-button_line.is-third",
                                                    selectorGuids: [
                                                        "f1687aec-8b75-37a3-c041-1eb7452af2ab",
                                                        "f1687aec-8b75-37a3-c041-1eb7452af2b0",
                                                    ],
                                                },
                                                zValue: 0,
                                                xUnit: "DEG",
                                                yUnit: "DEG",
                                                zUnit: "deg",
                                            },
                                        },
                                    ],
                                },
                                {
                                    actionItems: [
                                        {
                                            id: "a-17-n-3",
                                            actionTypeId: "TRANSFORM_SCALE",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 0,
                                                target: {
                                                    useEventTarget: "CHILDREN",
                                                    selector: ".nav-button_line.is-second",
                                                    selectorGuids: [
                                                        "f1687aec-8b75-37a3-c041-1eb7452af2ab",
                                                        "f1687aec-8b75-37a3-c041-1eb7452af2af",
                                                    ],
                                                },
                                                xValue: 1,
                                                locked: !1,
                                            },
                                        },
                                    ],
                                },
                                {
                                    actionItems: [
                                        {
                                            id: "a-17-n-4",
                                            actionTypeId: "TRANSFORM_MOVE",
                                            config: {
                                                delay: 0,
                                                easing: "outQuad",
                                                duration: 250,
                                                target: {
                                                    useEventTarget: "CHILDREN",
                                                    selector: ".nav-button_line.is-first",
                                                    selectorGuids: [
                                                        "f1687aec-8b75-37a3-c041-1eb7452af2ab",
                                                        "f1687aec-8b75-37a3-c041-1eb7452af2ae",
                                                    ],
                                                },
                                                yValue: -350,
                                                xUnit: "PX",
                                                yUnit: "%",
                                                zUnit: "PX",
                                            },
                                        },
                                        {
                                            id: "a-17-n-5",
                                            actionTypeId: "TRANSFORM_MOVE",
                                            config: {
                                                delay: 0,
                                                easing: "outQuad",
                                                duration: 250,
                                                target: {
                                                    useEventTarget: "CHILDREN",
                                                    selector: ".nav-button_line.is-third",
                                                    selectorGuids: [
                                                        "f1687aec-8b75-37a3-c041-1eb7452af2ab",
                                                        "f1687aec-8b75-37a3-c041-1eb7452af2b0",
                                                    ],
                                                },
                                                yValue: 350,
                                                xUnit: "PX",
                                                yUnit: "%",
                                                zUnit: "PX",
                                            },
                                        },
                                    ],
                                },
                            ],
                            useFirstGroupAsInitialState: !1,
                            createdOn: 0x192d541e162,
                        },
                        "a-20": {
                            id: "a-20",
                            title: "Button icon - hover on",
                            actionItemGroups: [
                                {
                                    actionItems: [
                                        {
                                            id: "a-20-n",
                                            actionTypeId: "TRANSFORM_MOVE",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 500,
                                                target: {},
                                                xValue: 0,
                                                xUnit: "%",
                                                yUnit: "PX",
                                                zUnit: "PX",
                                            },
                                        },
                                    ],
                                },
                                {
                                    actionItems: [
                                        {
                                            id: "a-20-n-2",
                                            actionTypeId: "TRANSFORM_MOVE",
                                            config: {
                                                delay: 0,
                                                easing: "outQuad",
                                                duration: 300,
                                                target: {},
                                                xValue: 25,
                                                xUnit: "%",
                                                yUnit: "PX",
                                                zUnit: "PX",
                                            },
                                        },
                                    ],
                                },
                            ],
                            useFirstGroupAsInitialState: !0,
                            createdOn: 0x193b769a59f,
                        },
                        "a-21": {
                            id: "a-21",
                            title: "Button icon - hover off",
                            actionItemGroups: [
                                {
                                    actionItems: [
                                        {
                                            id: "a-21-n",
                                            actionTypeId: "TRANSFORM_MOVE",
                                            config: {
                                                delay: 0,
                                                easing: "outQuad",
                                                duration: 300,
                                                target: {},
                                                xValue: 0,
                                                xUnit: "%",
                                                yUnit: "PX",
                                                zUnit: "PX",
                                            },
                                        },
                                    ],
                                },
                            ],
                            useFirstGroupAsInitialState: !1,
                            createdOn: 0x193b769a59f,
                        },
                        "a-23": {
                            id: "a-23",
                            title: "Navbar - scroll down",
                            actionItemGroups: [
                                {
                                    actionItems: [
                                        {
                                            id: "a-23-n",
                                            actionTypeId: "TRANSFORM_MOVE",
                                            config: {
                                                delay: 0,
                                                easing: "outQuart",
                                                duration: 1e3,
                                                target: { id: "9edf84aa-1c78-d247-2c17-fa546717f184" },
                                                yValue: 0,
                                                xUnit: "PX",
                                                yUnit: "%",
                                                zUnit: "PX",
                                            },
                                        },
                                    ],
                                },
                            ],
                            useFirstGroupAsInitialState: !1,
                            createdOn: 0x19547ab43e8,
                        },
                        "a-22": {
                            id: "a-22",
                            title: "Navbar - scroll up",
                            actionItemGroups: [
                                {
                                    actionItems: [
                                        {
                                            id: "a-22-n",
                                            actionTypeId: "TRANSFORM_MOVE",
                                            config: {
                                                delay: 0,
                                                easing: "outQuart",
                                                duration: 1e3,
                                                target: { id: "9edf84aa-1c78-d247-2c17-fa546717f184" },
                                                yValue: -100,
                                                xUnit: "PX",
                                                yUnit: "%",
                                                zUnit: "PX",
                                            },
                                        },
                                    ],
                                },
                            ],
                            useFirstGroupAsInitialState: !1,
                            createdOn: 0x19547ab43e8,
                        },
                        "a-24": {
                            id: "a-24",
                            title: "Dropdown opens",
                            actionItemGroups: [
                                {
                                    actionItems: [
                                        {
                                            id: "a-24-n",
                                            actionTypeId: "STYLE_SIZE",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 500,
                                                target: {},
                                                heightValue: 0,
                                                widthUnit: "PX",
                                                heightUnit: "px",
                                                locked: !1,
                                            },
                                        },
                                        {
                                            id: "a-24-n-2",
                                            actionTypeId: "TRANSFORM_ROTATE",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 500,
                                                target: {},
                                                zValue: 0,
                                                xUnit: "DEG",
                                                yUnit: "DEG",
                                                zUnit: "deg",
                                            },
                                        },
                                    ],
                                },
                                {
                                    actionItems: [
                                        {
                                            id: "a-24-n-3",
                                            actionTypeId: "STYLE_SIZE",
                                            config: {
                                                delay: 0,
                                                easing: "outQuad",
                                                duration: 500,
                                                target: {},
                                                widthUnit: "PX",
                                                heightUnit: "AUTO",
                                                locked: !1,
                                            },
                                        },
                                        {
                                            id: "a-24-n-4",
                                            actionTypeId: "TRANSFORM_ROTATE",
                                            config: {
                                                delay: 0,
                                                easing: "inQuad",
                                                duration: 300,
                                                target: {},
                                                zValue: 180,
                                                xUnit: "DEG",
                                                yUnit: "DEG",
                                                zUnit: "deg",
                                            },
                                        },
                                    ],
                                },
                            ],
                            useFirstGroupAsInitialState: !0,
                            createdOn: 0x1946c1a1076,
                        },
                        "a-25": {
                            id: "a-25",
                            title: "Dropdown closes",
                            actionItemGroups: [
                                {
                                    actionItems: [
                                        {
                                            id: "a-25-n",
                                            actionTypeId: "STYLE_SIZE",
                                            config: {
                                                delay: 0,
                                                easing: "outQuad",
                                                duration: 500,
                                                target: {},
                                                heightValue: 0,
                                                widthUnit: "PX",
                                                heightUnit: "px",
                                                locked: !1,
                                            },
                                        },
                                        {
                                            id: "a-25-n-2",
                                            actionTypeId: "TRANSFORM_ROTATE",
                                            config: {
                                                delay: 0,
                                                easing: "outQuad",
                                                duration: 300,
                                                target: {},
                                                zValue: 0,
                                                xUnit: "DEG",
                                                yUnit: "DEG",
                                                zUnit: "deg",
                                            },
                                        },
                                    ],
                                },
                            ],
                            useFirstGroupAsInitialState: !1,
                            createdOn: 0x1946c1a1076,
                        },
                        a: {
                            id: "a",
                            title: "View - 0.1s",
                            actionItemGroups: [
                                {
                                    actionItems: [
                                        {
                                            id: "a-n",
                                            actionTypeId: "STYLE_OPACITY",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 500,
                                                target: {
                                                    useEventTarget: !0,
                                                    id: "66aaa6f9df23317315a19aa3|593fb161-df47-08f4-613c-8f442471082a",
                                                },
                                                value: 0,
                                                unit: "",
                                            },
                                        },
                                        {
                                            id: "a-n-2",
                                            actionTypeId: "TRANSFORM_MOVE",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 500,
                                                target: {
                                                    useEventTarget: !0,
                                                    id: "66aaa6f9df23317315a19aa3|593fb161-df47-08f4-613c-8f442471082a",
                                                },
                                                yValue: 15,
                                                xUnit: "PX",
                                                yUnit: "%",
                                                zUnit: "PX",
                                            },
                                        },
                                    ],
                                },
                                {
                                    actionItems: [
                                        {
                                            id: "a-n-3",
                                            actionTypeId: "STYLE_OPACITY",
                                            config: {
                                                delay: 100,
                                                easing: "outQuart",
                                                duration: 700,
                                                target: {
                                                    useEventTarget: !0,
                                                    id: "66aaa6f9df23317315a19aa3|593fb161-df47-08f4-613c-8f442471082a",
                                                },
                                                value: 1,
                                                unit: "",
                                            },
                                        },
                                        {
                                            id: "a-n-4",
                                            actionTypeId: "TRANSFORM_MOVE",
                                            config: {
                                                delay: 100,
                                                easing: "outQuart",
                                                duration: 700,
                                                target: {
                                                    useEventTarget: !0,
                                                    id: "66aaa6f9df23317315a19aa3|593fb161-df47-08f4-613c-8f442471082a",
                                                },
                                                yValue: 0,
                                                xUnit: "PX",
                                                yUnit: "%",
                                                zUnit: "PX",
                                            },
                                        },
                                    ],
                                },
                            ],
                            useFirstGroupAsInitialState: !0,
                            createdOn: 0x191450a9e51,
                        },
                        "a-29": {
                            id: "a-29",
                            title: "Button - Hover on",
                            actionItemGroups: [
                                {
                                    actionItems: [
                                        {
                                            id: "a-29-n",
                                            actionTypeId: "TRANSFORM_SCALE",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 500,
                                                target: {
                                                    useEventTarget: !0,
                                                    id: "6d942098-b1f3-8141-35b8-ff1dec22bdd9",
                                                },
                                                xValue: 1,
                                                yValue: 1,
                                                locked: !0,
                                            },
                                        },
                                        {
                                            id: "a-29-n-2",
                                            actionTypeId: "TRANSFORM_MOVE",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 500,
                                                target: {
                                                    useEventTarget: "CHILDREN",
                                                    selector: ".icon-1x1-small",
                                                    selectorGuids: ["07815991-952a-8d98-0e00-e4c25af270ec"],
                                                },
                                                xValue: 0,
                                                xUnit: "%",
                                                yUnit: "PX",
                                                zUnit: "PX",
                                            },
                                        },
                                        {
                                            id: "a-29-n-3",
                                            actionTypeId: "TRANSFORM_MOVE",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 500,
                                                target: {
                                                    useEventTarget: "CHILDREN",
                                                    selector: ".icon-1x1-small.is-hide",
                                                    selectorGuids: [
                                                        "07815991-952a-8d98-0e00-e4c25af270ec",
                                                        "b3fd3e50-113a-82f5-3de5-7290146586c1",
                                                    ],
                                                },
                                                xValue: 0,
                                                xUnit: "%",
                                                yUnit: "PX",
                                                zUnit: "PX",
                                            },
                                        },
                                    ],
                                },
                                {
                                    actionItems: [
                                        {
                                            id: "a-29-n-4",
                                            actionTypeId: "TRANSFORM_SCALE",
                                            config: {
                                                delay: 0,
                                                easing: "outQuart",
                                                duration: 300,
                                                target: {
                                                    useEventTarget: !0,
                                                    id: "6d942098-b1f3-8141-35b8-ff1dec22bdd9",
                                                },
                                                xValue: 0.96,
                                                yValue: 0.96,
                                                locked: !0,
                                            },
                                        },
                                        {
                                            id: "a-29-n-6",
                                            actionTypeId: "TRANSFORM_MOVE",
                                            config: {
                                                delay: 0,
                                                easing: "outQuart",
                                                duration: 300,
                                                target: {
                                                    useEventTarget: "CHILDREN",
                                                    selector: ".icon-1x1-small.is-hide",
                                                    selectorGuids: [
                                                        "07815991-952a-8d98-0e00-e4c25af270ec",
                                                        "b3fd3e50-113a-82f5-3de5-7290146586c1",
                                                    ],
                                                },
                                                xValue: 1.5,
                                                xUnit: "rem",
                                                yUnit: "PX",
                                                zUnit: "PX",
                                            },
                                        },
                                        {
                                            id: "a-29-n-5",
                                            actionTypeId: "TRANSFORM_MOVE",
                                            config: {
                                                delay: 0,
                                                easing: "outQuart",
                                                duration: 300,
                                                target: {
                                                    useEventTarget: "CHILDREN",
                                                    selector: ".icon-1x1-small",
                                                    selectorGuids: ["07815991-952a-8d98-0e00-e4c25af270ec"],
                                                },
                                                xValue: 1.5,
                                                xUnit: "rem",
                                                yUnit: "PX",
                                                zUnit: "PX",
                                            },
                                        },
                                    ],
                                },
                            ],
                            useFirstGroupAsInitialState: !0,
                            createdOn: 0x198398efea0,
                        },
                        "a-31": {
                            id: "a-31",
                            title: "Loop",
                            actionItemGroups: [
                                {
                                    actionItems: [
                                        {
                                            id: "a-31-n",
                                            actionTypeId: "TRANSFORM_MOVE",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 500,
                                                target: {
                                                    useEventTarget: "CHILDREN",
                                                    selector: ".loop_row",
                                                    selectorGuids: ["e1983aad-6003-b152-c430-dfdf55b77119"],
                                                },
                                                xValue: 0,
                                                xUnit: "%",
                                                yUnit: "PX",
                                                zUnit: "PX",
                                            },
                                        },
                                    ],
                                },
                                {
                                    actionItems: [
                                        {
                                            id: "a-31-n-2",
                                            actionTypeId: "TRANSFORM_MOVE",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 3e4,
                                                target: {
                                                    useEventTarget: "CHILDREN",
                                                    selector: ".loop_row",
                                                    selectorGuids: ["e1983aad-6003-b152-c430-dfdf55b77119"],
                                                },
                                                xValue: -100,
                                                xUnit: "%",
                                                yUnit: "PX",
                                                zUnit: "PX",
                                            },
                                        },
                                    ],
                                },
                                {
                                    actionItems: [
                                        {
                                            id: "a-31-n-3",
                                            actionTypeId: "TRANSFORM_MOVE",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 0,
                                                target: {
                                                    useEventTarget: "CHILDREN",
                                                    selector: ".loop_row",
                                                    selectorGuids: ["e1983aad-6003-b152-c430-dfdf55b77119"],
                                                },
                                                xValue: 0,
                                                xUnit: "%",
                                                yUnit: "PX",
                                                zUnit: "PX",
                                            },
                                        },
                                    ],
                                },
                            ],
                            useFirstGroupAsInitialState: !0,
                            createdOn: 0x19cfd122fc5,
                        },
                        "a-32": {
                            id: "a-32",
                            title: "On Hover Card Blog",
                            actionItemGroups: [
                                {
                                    actionItems: [
                                        {
                                            id: "a-32-n",
                                            actionTypeId: "TRANSFORM_SCALE",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 500,
                                                target: {
                                                    useEventTarget: "CHILDREN",
                                                    selector: ".img",
                                                    selectorGuids: ["5ff94027-8af6-6617-36aa-4d39c03dede5"],
                                                },
                                                xValue: 1,
                                                yValue: 1,
                                                locked: !0,
                                            },
                                        },
                                    ],
                                },
                                {
                                    actionItems: [
                                        {
                                            id: "a-32-n-2",
                                            actionTypeId: "TRANSFORM_SCALE",
                                            config: {
                                                delay: 0,
                                                easing: "outQuart",
                                                duration: 300,
                                                target: {
                                                    useEventTarget: "CHILDREN",
                                                    selector: ".img",
                                                    selectorGuids: ["5ff94027-8af6-6617-36aa-4d39c03dede5"],
                                                },
                                                xValue: 1.1,
                                                yValue: 1.1,
                                                locked: !0,
                                            },
                                        },
                                    ],
                                },
                            ],
                            useFirstGroupAsInitialState: !0,
                            createdOn: 0x19d05e6e267,
                        },
                        "a-33": {
                            id: "a-33",
                            title: "Off Hover Card Blog",
                            actionItemGroups: [
                                {
                                    actionItems: [
                                        {
                                            id: "a-33-n",
                                            actionTypeId: "TRANSFORM_SCALE",
                                            config: {
                                                delay: 0,
                                                easing: "outQuart",
                                                duration: 300,
                                                target: {
                                                    useEventTarget: "CHILDREN",
                                                    selector: ".img",
                                                    selectorGuids: ["5ff94027-8af6-6617-36aa-4d39c03dede5"],
                                                },
                                                xValue: 1,
                                                yValue: 1,
                                                locked: !0,
                                            },
                                        },
                                    ],
                                },
                            ],
                            useFirstGroupAsInitialState: !1,
                            createdOn: 0x19d05e6e267,
                        },
                        "a-37": {
                            id: "a-37",
                            title: "On Hover Service 01",
                            actionItemGroups: [
                                {
                                    actionItems: [
                                        {
                                            id: "a-37-n",
                                            actionTypeId: "STYLE_SIZE",
                                            config: {
                                                delay: 0,
                                                easing: "easeInOut",
                                                duration: 500,
                                                target: {
                                                    selector: ".service_card.is-first",
                                                    selectorGuids: [
                                                        "5dc6de90-b892-1836-7f6d-ce19a9a96876",
                                                        "5dc6de90-b892-1836-7f6d-ce19a9a96879",
                                                    ],
                                                },
                                                widthValue: 50,
                                                widthUnit: "%",
                                                heightUnit: "PX",
                                                locked: !1,
                                            },
                                        },
                                        {
                                            id: "a-37-n-2",
                                            actionTypeId: "STYLE_SIZE",
                                            config: {
                                                delay: 0,
                                                easing: "easeInOut",
                                                duration: 500,
                                                target: {
                                                    useEventTarget: "SIBLINGS",
                                                    selector: ".service_card.is-second",
                                                    selectorGuids: [
                                                        "5dc6de90-b892-1836-7f6d-ce19a9a96876",
                                                        "5dc6de90-b892-1836-7f6d-ce19a9a9687a",
                                                    ],
                                                },
                                                widthValue: 25,
                                                widthUnit: "%",
                                                heightUnit: "PX",
                                                locked: !1,
                                            },
                                        },
                                        {
                                            id: "a-37-n-3",
                                            actionTypeId: "STYLE_SIZE",
                                            config: {
                                                delay: 0,
                                                easing: "easeInOut",
                                                duration: 500,
                                                target: {
                                                    useEventTarget: "SIBLINGS",
                                                    selector: ".service_card.is-third",
                                                    selectorGuids: [
                                                        "5dc6de90-b892-1836-7f6d-ce19a9a96876",
                                                        "5dc6de90-b892-1836-7f6d-ce19a9a9687b",
                                                    ],
                                                },
                                                widthValue: 25,
                                                widthUnit: "%",
                                                heightUnit: "PX",
                                                locked: !1,
                                            },
                                        },
                                        {
                                            id: "a-37-n-4",
                                            actionTypeId: "GENERAL_DISPLAY",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 0,
                                                target: {
                                                    useEventTarget: "CHILDREN",
                                                    selector: ".works_img.is-first",
                                                    selectorGuids: [
                                                        "34973320-e661-ba5c-5650-d01ffc7dfb84",
                                                        "49ee327a-f118-e405-7026-820ea4b521de",
                                                    ],
                                                },
                                                value: "block",
                                            },
                                        },
                                        {
                                            id: "a-37-n-5",
                                            actionTypeId: "GENERAL_DISPLAY",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 0,
                                                target: {
                                                    selector: ".works_img.is-second",
                                                    selectorGuids: [
                                                        "34973320-e661-ba5c-5650-d01ffc7dfb84",
                                                        "08bd0024-1dc3-aaa9-0aca-0d2dfb76cc07",
                                                    ],
                                                },
                                                value: "none",
                                            },
                                        },
                                        {
                                            id: "a-37-n-6",
                                            actionTypeId: "GENERAL_DISPLAY",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 0,
                                                target: {
                                                    selector: ".works_img.is-third",
                                                    selectorGuids: [
                                                        "34973320-e661-ba5c-5650-d01ffc7dfb84",
                                                        "5da08c25-8d9c-3e4d-c551-4a11e6ac6da9",
                                                    ],
                                                },
                                                value: "none",
                                            },
                                        },
                                    ],
                                },
                            ],
                            useFirstGroupAsInitialState: !1,
                            createdOn: 0x19c543b684d,
                        },
                        "a-35": {
                            id: "a-35",
                            title: "On Hover Work 02",
                            actionItemGroups: [
                                {
                                    actionItems: [
                                        {
                                            id: "a-35-n",
                                            actionTypeId: "STYLE_SIZE",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 500,
                                                target: {},
                                                widthValue: 25,
                                                widthUnit: "%",
                                                heightUnit: "PX",
                                                locked: !1,
                                            },
                                        },
                                        {
                                            id: "a-35-n-2",
                                            actionTypeId: "STYLE_SIZE",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 500,
                                                target: {
                                                    useEventTarget: !0,
                                                    id: "69b836e6bafbba4fa18158b3|8b3ddb92-e629-df13-fa64-8ec4c2f3bb18",
                                                },
                                                widthValue: 50,
                                                widthUnit: "%",
                                                heightUnit: "PX",
                                                locked: !1,
                                            },
                                        },
                                    ],
                                },
                            ],
                            useFirstGroupAsInitialState: !1,
                            createdOn: 0x19d22484d59,
                        },
                        "a-36": {
                            id: "a-36",
                            title: "Off Hover Services",
                            actionItemGroups: [
                                {
                                    actionItems: [
                                        {
                                            id: "a-36-n",
                                            actionTypeId: "STYLE_SIZE",
                                            config: {
                                                delay: 0,
                                                easing: "easeInOut",
                                                duration: 500,
                                                target: {
                                                    useEventTarget: "CHILDREN",
                                                    selector: ".service_card.is-first",
                                                    selectorGuids: [
                                                        "5dc6de90-b892-1836-7f6d-ce19a9a96876",
                                                        "5dc6de90-b892-1836-7f6d-ce19a9a96879",
                                                    ],
                                                },
                                                widthValue: 50,
                                                widthUnit: "%",
                                                heightUnit: "PX",
                                                locked: !1,
                                            },
                                        },
                                        {
                                            id: "a-36-n-2",
                                            actionTypeId: "STYLE_SIZE",
                                            config: {
                                                delay: 0,
                                                easing: "easeInOut",
                                                duration: 500,
                                                target: {
                                                    useEventTarget: "CHILDREN",
                                                    selector: ".service_card.is-second",
                                                    selectorGuids: [
                                                        "5dc6de90-b892-1836-7f6d-ce19a9a96876",
                                                        "5dc6de90-b892-1836-7f6d-ce19a9a9687a",
                                                    ],
                                                },
                                                widthValue: 25,
                                                widthUnit: "%",
                                                heightUnit: "PX",
                                                locked: !1,
                                            },
                                        },
                                        {
                                            id: "a-36-n-3",
                                            actionTypeId: "STYLE_SIZE",
                                            config: {
                                                delay: 0,
                                                easing: "easeInOut",
                                                duration: 500,
                                                target: {
                                                    useEventTarget: "CHILDREN",
                                                    selector: ".service_card.is-third",
                                                    selectorGuids: [
                                                        "5dc6de90-b892-1836-7f6d-ce19a9a96876",
                                                        "5dc6de90-b892-1836-7f6d-ce19a9a9687b",
                                                    ],
                                                },
                                                widthValue: 25,
                                                widthUnit: "%",
                                                heightUnit: "PX",
                                                locked: !1,
                                            },
                                        },
                                        {
                                            id: "a-36-n-4",
                                            actionTypeId: "GENERAL_DISPLAY",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 0,
                                                target: {
                                                    useEventTarget: "CHILDREN",
                                                    selector: ".works_img.is-first",
                                                    selectorGuids: [
                                                        "34973320-e661-ba5c-5650-d01ffc7dfb84",
                                                        "49ee327a-f118-e405-7026-820ea4b521de",
                                                    ],
                                                },
                                                value: "block",
                                            },
                                        },
                                        {
                                            id: "a-36-n-5",
                                            actionTypeId: "GENERAL_DISPLAY",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 0,
                                                target: {
                                                    useEventTarget: "CHILDREN",
                                                    selector: ".works_img.is-second",
                                                    selectorGuids: [
                                                        "34973320-e661-ba5c-5650-d01ffc7dfb84",
                                                        "08bd0024-1dc3-aaa9-0aca-0d2dfb76cc07",
                                                    ],
                                                },
                                                value: "none",
                                            },
                                        },
                                        {
                                            id: "a-36-n-6",
                                            actionTypeId: "GENERAL_DISPLAY",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 0,
                                                target: {
                                                    useEventTarget: "CHILDREN",
                                                    selector: ".works_img.is-third",
                                                    selectorGuids: [
                                                        "34973320-e661-ba5c-5650-d01ffc7dfb84",
                                                        "5da08c25-8d9c-3e4d-c551-4a11e6ac6da9",
                                                    ],
                                                },
                                                value: "none",
                                            },
                                        },
                                    ],
                                },
                            ],
                            useFirstGroupAsInitialState: !1,
                            createdOn: 0x19c5792e973,
                        },
                        "a-38": {
                            id: "a-38",
                            title: "On Hover Service 02",
                            actionItemGroups: [
                                {
                                    actionItems: [
                                        {
                                            id: "a-38-n",
                                            actionTypeId: "STYLE_SIZE",
                                            config: {
                                                delay: 0,
                                                easing: "easeInOut",
                                                duration: 500,
                                                target: {
                                                    useEventTarget: "SIBLINGS",
                                                    selector: ".service_card.is-first",
                                                    selectorGuids: [
                                                        "5dc6de90-b892-1836-7f6d-ce19a9a96876",
                                                        "5dc6de90-b892-1836-7f6d-ce19a9a96879",
                                                    ],
                                                },
                                                widthValue: 25,
                                                widthUnit: "%",
                                                heightUnit: "PX",
                                                locked: !1,
                                            },
                                        },
                                        {
                                            id: "a-38-n-2",
                                            actionTypeId: "STYLE_SIZE",
                                            config: {
                                                delay: 0,
                                                easing: "easeInOut",
                                                duration: 500,
                                                target: {
                                                    selector: ".service_card.is-second",
                                                    selectorGuids: [
                                                        "5dc6de90-b892-1836-7f6d-ce19a9a96876",
                                                        "5dc6de90-b892-1836-7f6d-ce19a9a9687a",
                                                    ],
                                                },
                                                widthValue: 50,
                                                widthUnit: "%",
                                                heightUnit: "PX",
                                                locked: !1,
                                            },
                                        },
                                        {
                                            id: "a-38-n-3",
                                            actionTypeId: "STYLE_SIZE",
                                            config: {
                                                delay: 0,
                                                easing: "easeInOut",
                                                duration: 500,
                                                target: {
                                                    useEventTarget: "SIBLINGS",
                                                    selector: ".service_card.is-third",
                                                    selectorGuids: [
                                                        "5dc6de90-b892-1836-7f6d-ce19a9a96876",
                                                        "5dc6de90-b892-1836-7f6d-ce19a9a9687b",
                                                    ],
                                                },
                                                widthValue: 25,
                                                widthUnit: "%",
                                                heightUnit: "PX",
                                                locked: !1,
                                            },
                                        },
                                        {
                                            id: "a-38-n-4",
                                            actionTypeId: "GENERAL_DISPLAY",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 0,
                                                target: {
                                                    selector: ".works_img.is-first",
                                                    selectorGuids: [
                                                        "34973320-e661-ba5c-5650-d01ffc7dfb84",
                                                        "49ee327a-f118-e405-7026-820ea4b521de",
                                                    ],
                                                },
                                                value: "none",
                                            },
                                        },
                                        {
                                            id: "a-38-n-5",
                                            actionTypeId: "GENERAL_DISPLAY",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 0,
                                                target: {
                                                    useEventTarget: "CHILDREN",
                                                    selector: ".works_img.is-second",
                                                    selectorGuids: [
                                                        "34973320-e661-ba5c-5650-d01ffc7dfb84",
                                                        "08bd0024-1dc3-aaa9-0aca-0d2dfb76cc07",
                                                    ],
                                                },
                                                value: "block",
                                            },
                                        },
                                        {
                                            id: "a-38-n-6",
                                            actionTypeId: "GENERAL_DISPLAY",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 0,
                                                target: {
                                                    selector: ".works_img.is-third",
                                                    selectorGuids: [
                                                        "34973320-e661-ba5c-5650-d01ffc7dfb84",
                                                        "5da08c25-8d9c-3e4d-c551-4a11e6ac6da9",
                                                    ],
                                                },
                                                value: "none",
                                            },
                                        },
                                    ],
                                },
                            ],
                            useFirstGroupAsInitialState: !1,
                            createdOn: 0x19c5440a755,
                        },
                        "a-39": {
                            id: "a-39",
                            title: "On Hover Service 03",
                            actionItemGroups: [
                                {
                                    actionItems: [
                                        {
                                            id: "a-39-n",
                                            actionTypeId: "STYLE_SIZE",
                                            config: {
                                                delay: 0,
                                                easing: "easeInOut",
                                                duration: 500,
                                                target: {
                                                    useEventTarget: "SIBLINGS",
                                                    selector: ".service_card.is-first",
                                                    selectorGuids: [
                                                        "5dc6de90-b892-1836-7f6d-ce19a9a96876",
                                                        "5dc6de90-b892-1836-7f6d-ce19a9a96879",
                                                    ],
                                                },
                                                widthValue: 25,
                                                widthUnit: "%",
                                                heightUnit: "PX",
                                                locked: !1,
                                            },
                                        },
                                        {
                                            id: "a-39-n-2",
                                            actionTypeId: "STYLE_SIZE",
                                            config: {
                                                delay: 0,
                                                easing: "easeInOut",
                                                duration: 500,
                                                target: {
                                                    useEventTarget: "SIBLINGS",
                                                    selector: ".service_card.is-second",
                                                    selectorGuids: [
                                                        "5dc6de90-b892-1836-7f6d-ce19a9a96876",
                                                        "5dc6de90-b892-1836-7f6d-ce19a9a9687a",
                                                    ],
                                                },
                                                widthValue: 25,
                                                widthUnit: "%",
                                                heightUnit: "PX",
                                                locked: !1,
                                            },
                                        },
                                        {
                                            id: "a-39-n-3",
                                            actionTypeId: "STYLE_SIZE",
                                            config: {
                                                delay: 0,
                                                easing: "easeInOut",
                                                duration: 500,
                                                target: {
                                                    selector: ".service_card.is-third",
                                                    selectorGuids: [
                                                        "5dc6de90-b892-1836-7f6d-ce19a9a96876",
                                                        "5dc6de90-b892-1836-7f6d-ce19a9a9687b",
                                                    ],
                                                },
                                                widthValue: 50,
                                                widthUnit: "%",
                                                heightUnit: "PX",
                                                locked: !1,
                                            },
                                        },
                                        {
                                            id: "a-39-n-4",
                                            actionTypeId: "GENERAL_DISPLAY",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 0,
                                                target: {
                                                    selector: ".works_img.is-first",
                                                    selectorGuids: [
                                                        "34973320-e661-ba5c-5650-d01ffc7dfb84",
                                                        "49ee327a-f118-e405-7026-820ea4b521de",
                                                    ],
                                                },
                                                value: "none",
                                            },
                                        },
                                        {
                                            id: "a-39-n-5",
                                            actionTypeId: "GENERAL_DISPLAY",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 0,
                                                target: {
                                                    selector: ".works_img.is-second",
                                                    selectorGuids: [
                                                        "34973320-e661-ba5c-5650-d01ffc7dfb84",
                                                        "08bd0024-1dc3-aaa9-0aca-0d2dfb76cc07",
                                                    ],
                                                },
                                                value: "none",
                                            },
                                        },
                                        {
                                            id: "a-39-n-6",
                                            actionTypeId: "GENERAL_DISPLAY",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 0,
                                                target: {
                                                    useEventTarget: "CHILDREN",
                                                    selector: ".works_img.is-third",
                                                    selectorGuids: [
                                                        "34973320-e661-ba5c-5650-d01ffc7dfb84",
                                                        "5da08c25-8d9c-3e4d-c551-4a11e6ac6da9",
                                                    ],
                                                },
                                                value: "block",
                                            },
                                        },
                                    ],
                                },
                            ],
                            useFirstGroupAsInitialState: !1,
                            createdOn: 0x19c545b6b69,
                        },
                        "a-40": {
                            id: "a-40",
                            title: "Users Appear",
                            actionItemGroups: [
                                {
                                    actionItems: [
                                        {
                                            id: "a-40-n",
                                            actionTypeId: "TRANSFORM_MOVE",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 500,
                                                target: {},
                                                xValue: 4,
                                                xUnit: "rem",
                                                yUnit: "PX",
                                                zUnit: "PX",
                                            },
                                        },
                                        {
                                            id: "a-40-n-2",
                                            actionTypeId: "STYLE_OPACITY",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 500,
                                                target: {},
                                                value: 0,
                                                unit: "",
                                            },
                                        },
                                        {
                                            id: "a-40-n-3",
                                            actionTypeId: "TRANSFORM_MOVE",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 500,
                                                target: {},
                                                xValue: 4,
                                                xUnit: "rem",
                                                yUnit: "PX",
                                                zUnit: "PX",
                                            },
                                        },
                                        {
                                            id: "a-40-n-4",
                                            actionTypeId: "STYLE_OPACITY",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 500,
                                                target: {},
                                                value: 0,
                                                unit: "",
                                            },
                                        },
                                        {
                                            id: "a-40-n-5",
                                            actionTypeId: "TRANSFORM_MOVE",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 500,
                                                target: {},
                                                xValue: 4,
                                                xUnit: "rem",
                                                yUnit: "PX",
                                                zUnit: "PX",
                                            },
                                        },
                                        {
                                            id: "a-40-n-6",
                                            actionTypeId: "STYLE_OPACITY",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 500,
                                                target: {},
                                                value: 0,
                                                unit: "",
                                            },
                                        },
                                        {
                                            id: "a-40-n-7",
                                            actionTypeId: "TRANSFORM_MOVE",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 500,
                                                target: {},
                                                xValue: 4,
                                                xUnit: "rem",
                                                yUnit: "PX",
                                                zUnit: "PX",
                                            },
                                        },
                                        {
                                            id: "a-40-n-8",
                                            actionTypeId: "STYLE_OPACITY",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 500,
                                                target: {},
                                                value: 0,
                                                unit: "",
                                            },
                                        },
                                        {
                                            id: "a-40-n-9",
                                            actionTypeId: "TRANSFORM_MOVE",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 500,
                                                target: {},
                                                xValue: 4,
                                                xUnit: "rem",
                                                yUnit: "PX",
                                                zUnit: "PX",
                                            },
                                        },
                                        {
                                            id: "a-40-n-10",
                                            actionTypeId: "STYLE_OPACITY",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 500,
                                                target: {},
                                                value: 0,
                                                unit: "",
                                            },
                                        },
                                        {
                                            id: "a-40-n-11",
                                            actionTypeId: "TRANSFORM_MOVE",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 500,
                                                target: {},
                                                xValue: 4,
                                                xUnit: "rem",
                                                yUnit: "PX",
                                                zUnit: "PX",
                                            },
                                        },
                                        {
                                            id: "a-40-n-12",
                                            actionTypeId: "STYLE_OPACITY",
                                            config: {
                                                delay: 0,
                                                easing: "",
                                                duration: 500,
                                                target: {},
                                                value: 0,
                                                unit: "",
                                            },
                                        },
                                    ],
                                },
                                {
                                    actionItems: [
                                        {
                                            id: "a-40-n-13",
                                            actionTypeId: "TRANSFORM_MOVE",
                                            config: {
                                                delay: 100,
                                                easing: "outQuart",
                                                duration: 500,
                                                target: {},
                                                xValue: 0,
                                                xUnit: "rem",
                                                yUnit: "PX",
                                                zUnit: "PX",
                                            },
                                        },
                                        {
                                            id: "a-40-n-14",
                                            actionTypeId: "STYLE_OPACITY",
                                            config: {
                                                delay: 100,
                                                easing: "outQuart",
                                                duration: 500,
                                                target: {},
                                                value: 1,
                                                unit: "",
                                            },
                                        },
                                        {
                                            id: "a-40-n-15",
                                            actionTypeId: "STYLE_OPACITY",
                                            config: {
                                                delay: 200,
                                                easing: "outQuart",
                                                duration: 500,
                                                target: {},
                                                value: 1,
                                                unit: "",
                                            },
                                        },
                                        {
                                            id: "a-40-n-16",
                                            actionTypeId: "TRANSFORM_MOVE",
                                            config: {
                                                delay: 200,
                                                easing: "outQuart",
                                                duration: 500,
                                                target: {},
                                                xValue: 0,
                                                xUnit: "rem",
                                                yUnit: "PX",
                                                zUnit: "PX",
                                            },
                                        },
                                        {
                                            id: "a-40-n-17",
                                            actionTypeId: "TRANSFORM_MOVE",
                                            config: {
                                                delay: 300,
                                                easing: "outQuart",
                                                duration: 500,
                                                target: {},
                                                xValue: 0,
                                                xUnit: "rem",
                                                yUnit: "PX",
                                                zUnit: "PX",
                                            },
                                        },
                                        {
                                            id: "a-40-n-18",
                                            actionTypeId: "STYLE_OPACITY",
                                            config: {
                                                delay: 300,
                                                easing: "outQuart",
                                                duration: 500,
                                                target: {},
                                                value: 1,
                                                unit: "",
                                            },
                                        },
                                        {
                                            id: "a-40-n-19",
                                            actionTypeId: "TRANSFORM_MOVE",
                                            config: {
                                                delay: 400,
                                                easing: "outQuart",
                                                duration: 500,
                                                target: {},
                                                xValue: 0,
                                                xUnit: "rem",
                                                yUnit: "PX",
                                                zUnit: "PX",
                                            },
                                        },
                                        {
                                            id: "a-40-n-20",
                                            actionTypeId: "STYLE_OPACITY",
                                            config: {
                                                delay: 400,
                                                easing: "outQuart",
                                                duration: 500,
                                                target: {},
                                                value: 1,
                                                unit: "",
                                            },
                                        },
                                        {
                                            id: "a-40-n-21",
                                            actionTypeId: "TRANSFORM_MOVE",
                                            config: {
                                                delay: 500,
                                                easing: "outQuart",
                                                duration: 500,
                                                target: {},
                                                xValue: 0,
                                                xUnit: "rem",
                                                yUnit: "PX",
                                                zUnit: "PX",
                                            },
                                        },
                                        {
                                            id: "a-40-n-22",
                                            actionTypeId: "STYLE_OPACITY",
                                            config: {
                                                delay: 500,
                                                easing: "outQuart",
                                                duration: 500,
                                                target: {},
                                                value: 1,
                                                unit: "",
                                            },
                                        },
                                        {
                                            id: "a-40-n-23",
                                            actionTypeId: "TRANSFORM_MOVE",
                                            config: {
                                                delay: 600,
                                                easing: "outQuart",
                                                duration: 500,
                                                target: {},
                                                xValue: 0,
                                                xUnit: "rem",
                                                yUnit: "PX",
                                                zUnit: "PX",
                                            },
                                        },
                                        {
                                            id: "a-40-n-24",
                                            actionTypeId: "STYLE_OPACITY",
                                            config: {
                                                delay: 600,
                                                easing: "outQuart",
                                                duration: 500,
                                                target: {},
                                                value: 1,
                                                unit: "",
                                            },
                                        },
                                    ],
                                },
                            ],
                            useFirstGroupAsInitialState: !0,
                            createdOn: 0x19c67e7e690,
                        },
                        slideInBottom: {
                            id: "slideInBottom",
                            useFirstGroupAsInitialState: !0,
                            actionItemGroups: [
                                {
                                    actionItems: [
                                        {
                                            actionTypeId: "STYLE_OPACITY",
                                            config: {
                                                delay: 0,
                                                duration: 0,
                                                target: { id: "N/A", appliesTo: "TRIGGER_ELEMENT", useEventTarget: !0 },
                                                value: 0,
                                            },
                                        },
                                    ],
                                },
                                {
                                    actionItems: [
                                        {
                                            actionTypeId: "TRANSFORM_MOVE",
                                            config: {
                                                delay: 0,
                                                duration: 0,
                                                target: { id: "N/A", appliesTo: "TRIGGER_ELEMENT", useEventTarget: !0 },
                                                xValue: 0,
                                                yValue: 100,
                                                xUnit: "PX",
                                                yUnit: "PX",
                                                zUnit: "PX",
                                            },
                                        },
                                    ],
                                },
                                {
                                    actionItems: [
                                        {
                                            actionTypeId: "TRANSFORM_MOVE",
                                            config: {
                                                delay: 0,
                                                easing: "outQuart",
                                                duration: 1e3,
                                                target: { id: "N/A", appliesTo: "TRIGGER_ELEMENT", useEventTarget: !0 },
                                                xValue: 0,
                                                yValue: 0,
                                                xUnit: "PX",
                                                yUnit: "PX",
                                                zUnit: "PX",
                                            },
                                        },
                                        {
                                            actionTypeId: "STYLE_OPACITY",
                                            config: {
                                                delay: 0,
                                                easing: "outQuart",
                                                duration: 1e3,
                                                target: { id: "N/A", appliesTo: "TRIGGER_ELEMENT", useEventTarget: !0 },
                                                value: 1,
                                            },
                                        },
                                    ],
                                },
                            ],
                        },
                    },
                    site: {
                        mediaQueries: [
                            { key: "main", min: 992, max: 1e4 },
                            { key: "medium", min: 768, max: 991 },
                            { key: "small", min: 480, max: 767 },
                            { key: "tiny", min: 0, max: 479 },
                        ],
                    },
                }),
                    "complete" === document.readyState
                        ? e()
                        : document.addEventListener("readystatechange", () => {
                              "complete" === document.readyState && e();
                          });
            },
        },
        t = {};
    function a(i) {
        var n = t[i];
        if (void 0 !== n) return n.exports;
        var o = (t[i] = { id: i, loaded: !1, exports: {} });
        return e[i](o, o.exports, a), (o.loaded = !0), o.exports;
    }
    (a.m = e),
        (a.d = (e, t) => {
            for (var i in t) a.o(t, i) && !a.o(e, i) && Object.defineProperty(e, i, { enumerable: !0, get: t[i] });
        }),
        (a.hmd = (e) => (
            (e = Object.create(e)).children || (e.children = []),
            Object.defineProperty(e, "exports", {
                enumerable: !0,
                set: () => {
                    throw Error(
                        "ES Modules may not assign module.exports or exports.*, Use ESM export syntax, instead: " + e.id
                    );
                },
            }),
            e
        )),
        (a.g = (() => {
            if ("object" == typeof globalThis) return globalThis;
            try {
                return this || Function("return this")();
            } catch (e) {
                if ("object" == typeof window) return window;
            }
        })()),
        (a.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
        (a.r = (e) => {
            "undefined" != typeof Symbol &&
                Symbol.toStringTag &&
                Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }),
                Object.defineProperty(e, "__esModule", { value: !0 });
        }),
        (a.nmd = (e) => ((e.paths = []), e.children || (e.children = []), e)),
        (() => {
            var e = [];
            a.O = (t, i, n, o) => {
                if (i) {
                    o = o || 0;
                    for (var d = e.length; d > 0 && e[d - 1][2] > o; d--) e[d] = e[d - 1];
                    e[d] = [i, n, o];
                    return;
                }
                for (var l = 1 / 0, d = 0; d < e.length; d++) {
                    for (var [i, n, o] = e[d], s = !0, c = 0; c < i.length; c++)
                        (!1 & o || l >= o) && Object.keys(a.O).every((e) => a.O[e](i[c]))
                            ? i.splice(c--, 1)
                            : ((s = !1), o < l && (l = o));
                    if (s) {
                        e.splice(d--, 1);
                        var r = n();
                        void 0 !== r && (t = r);
                    }
                }
                return t;
            };
        })(),
        (a.rv = () => "1.3.9"),
        (() => {
            var e = { 618: 0 };
            a.O.j = (t) => 0 === e[t];
            var t = (t, i) => {
                    var n,
                        o,
                        [d, l, s] = i,
                        c = 0;
                    if (d.some((t) => 0 !== e[t])) {
                        for (n in l) a.o(l, n) && (a.m[n] = l[n]);
                        if (s) var r = s(a);
                    }
                    for (t && t(i); c < d.length; c++) (o = d[c]), a.o(e, o) && e[o] && e[o][0](), (e[o] = 0);
                    return a.O(r);
                },
                i = (self.webpackChunk = self.webpackChunk || []);
            i.forEach(t.bind(null, 0)), (i.push = t.bind(null, i.push.bind(i)));
        })(),
        (a.ruid = "bundler=rspack@1.3.9");
    var i = a.O(void 0, ["87", "949"], function () {
        return a(5132);
    });
    i = a.O(i);
})();
