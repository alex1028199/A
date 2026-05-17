package com.game.entity;

import com.game.animation.AnimationGraph;
import com.game.animation.AnimationState;
import com.game.physics.CollisionEngine;
import org.joml.Vector3f;

public class Player {
    private final Vector3f position;
    private float rotationY;
    private final CollisionEngine.SphereCollider collider;
    private final AnimationGraph animationGraph;

    private static final float RUN_SPEED = 20;
    private static final float TURN_SPEED = 160;
    private static final float GRAVITY = -50;
    private static final float JUMP_POWER = 30;

    private float currentSpeed = 0;
    private float currentTurnSpeed = 0;
    private float upwardsVelocity = 0;

    public Player(Vector3f position, AnimationGraph animationGraph) {
        this.position = position;
        this.collider = new CollisionEngine.SphereCollider(new Vector3f(position), 1.0f);
        this.animationGraph = animationGraph;
    }

    public void move(float dt, boolean forward, boolean backward, boolean left, boolean right, boolean jump, float terrainHeight) {
        checkInputs(forward, backward, left, right, jump);
        rotationY += currentTurnSpeed * dt;
        float distance = currentSpeed * dt;
        float dx = (float) (distance * Math.sin(Math.toRadians(rotationY)));
        float dz = (float) (distance * Math.cos(Math.toRadians(rotationY)));
        position.x += dx;
        position.z += dz;
        upwardsVelocity += GRAVITY * dt;
        position.y += upwardsVelocity * dt;

        if (position.y < terrainHeight) {
            upwardsVelocity = 0;
            position.y = terrainHeight;
        }

        collider.center.set(position);
        updateAnimationState();
    }

    private void checkInputs(boolean forward, boolean backward, boolean left, boolean right, boolean jump) {
        if (forward) {
            currentSpeed = RUN_SPEED;
        } else if (backward) {
            currentSpeed = -RUN_SPEED;
        } else {
            currentSpeed = 0;
        }

        if (left) {
            currentTurnSpeed = TURN_SPEED;
        } else if (right) {
            currentTurnSpeed = -TURN_SPEED;
        } else {
            currentTurnSpeed = 0;
        }

        if (jump && position.y <= 0) { // Simple floor check
            upwardsVelocity = JUMP_POWER;
        }
    }

    private void updateAnimationState() {
        if (currentSpeed != 0) {
            animationGraph.setState(AnimationState.RUN);
        } else {
            animationGraph.setState(AnimationState.IDLE);
        }
    }

    public Vector3f getPosition() { return position; }
    public float getRotationY() { return rotationY; }
}
