package com.game.physics;

import org.joml.Vector3f;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

public class CollisionEngineTest {
    @Test
    public void testSphereTerrainCollision() {
        CollisionEngine.SphereCollider sphere = new CollisionEngine.SphereCollider(new Vector3f(0, 0, 0), 1.0f);
        assertTrue(CollisionEngine.checkSphereTerrainCollision(sphere, 0.5f));
        assertFalse(CollisionEngine.checkSphereTerrainCollision(sphere, -1.5f));
    }

    @Test
    public void testResolveSphereTerrainCollision() {
        CollisionEngine.SphereCollider sphere = new CollisionEngine.SphereCollider(new Vector3f(0, 0, 0), 1.0f);
        CollisionEngine.resolveSphereTerrainCollision(sphere, 0.5f);
        assertEquals(1.5f, sphere.center.y, 0.001f);
    }
}
