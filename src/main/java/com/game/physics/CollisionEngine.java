package com.game.physics;

import org.joml.Vector3f;

public class CollisionEngine {

    public static class SphereCollider {
        public Vector3f center;
        public float radius;

        public SphereCollider(Vector3f center, float radius) {
            this.center = center;
            this.radius = radius;
        }
    }

    public static boolean checkSphereTerrainCollision(SphereCollider sphere, float terrainHeight) {
        return sphere.center.y - sphere.radius < terrainHeight;
    }

    public static void resolveSphereTerrainCollision(SphereCollider sphere, float terrainHeight) {
        if (checkSphereTerrainCollision(sphere, terrainHeight)) {
            sphere.center.y = terrainHeight + sphere.radius;
        }
    }

    // Placeholder for swept-sphere collision detection against arbitrary meshes
    public static boolean checkSweptSphereCollision(Vector3f start, Vector3f end, float radius, Object mesh) {
        // Implementation for swept-sphere vs triangles
        return false;
    }
}
