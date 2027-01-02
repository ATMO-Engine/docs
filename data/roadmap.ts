/**
 * Roadmap shown on the home page. Edit freely: phases render left to right in this order.
 * Status: `done` (shipped), `active` (in progress, highlighted), `planned`.
 */
export type RoadmapStatus = "done" | "active" | "planned";

export interface RoadmapPhase {
    title: string;
    /** Short label above the title: a version, a milestone or a period. */
    label: string;
    status: RoadmapStatus;
    items: string[];
}

export const roadmap: RoadmapPhase[] = [
    {
        label: "Phase 0 · ~6 weeks",
        title: "Stabilize 1.x",
        status: "active",
        items: [
            "Safe entity, event and signal lifetimes",
            "Atomic saves and unsaved-changes prompts",
            "Every entity type saves and reloads unchanged",
            "Reliable addon loading and unloading",
            "Stricter CI with memory checks",
            "Version 1.1 on Windows, macOS and Linux",
        ],
    },
    {
        label: "Phase 1 · ~4 months",
        title: "Finish 2D",
        status: "planned",
        items: [
            "Sprite animation, tilemaps and particles",
            "Fixed-step physics, collision callbacks, joints and raycasts",
            "Gamepads and input rebinding",
            "Luau bindings for every 2D entity and resource",
            "Undo/redo, gizmos, tile and animation editors",
            "Working Windows exports and addons in exported games",
        ],
    },
    {
        label: "Phase 2 · ~3 months",
        title: "3D scenes and rendering",
        status: "planned",
        items: [
            "3D render passes on Vulkan and Metal, with 2D drawn on top",
            "Meshes, glTF import and PBR materials",
            "3D cameras, lights and shadows",
            "Luau bindings for 3D",
        ],
    },
    {
        label: "Phase 3 · ~2 months",
        title: "3D physics",
        status: "planned",
        items: [
            "Static, dynamic and kinematic 3D bodies",
            "Box, sphere, capsule, convex hull and mesh shapes",
            "Character controller and raycasts",
            "Collision callbacks and layers shared with 2D",
        ],
    },
    {
        label: "Phase 4 · ~3 months",
        title: "3D tooling",
        status: "planned",
        items: [
            "3D viewport with gizmos, grid and snapping",
            "Asset import pipeline with automatic reimport",
            "Material editor with a live 3D preview",
            "3D profiling and nightly benchmarks",
            "MCP tools and docs for every 3D entity",
        ],
    },
];
