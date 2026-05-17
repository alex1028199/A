package com.game.render;

import org.joml.Vector3f;

public class ThirdPersonCamera {
    private final Vector3f position;
    private final Vector3f rotation;
    private float distanceFromPlayer = 10;
    private float angleAroundPlayer = 0;

    public ThirdPersonCamera() {
        position = new Vector3f(0, 0, 0);
        rotation = new Vector3f(0, 0, 0);
    }

    public void update(Vector3f playerPosition, float mouseDX, float mouseDY) {
        calculateAngleAroundPlayer(mouseDX);
        calculatePitch(mouseDY);
        float horizontalDistance = calculateHorizontalDistance();
        float verticalDistance = calculateVerticalDistance();
        calculateCameraPosition(playerPosition, horizontalDistance, verticalDistance);
        this.rotation.y = 180 - (playerPosition.y + angleAroundPlayer);
    }

    private void calculateCameraPosition(Vector3f playerPosition, float horizDistance, float verticDistance) {
        float theta = playerPosition.y + angleAroundPlayer;
        float offsetX = (float) (horizDistance * Math.sin(Math.toRadians(theta)));
        float offsetZ = (float) (horizDistance * Math.cos(Math.toRadians(theta)));
        position.x = playerPosition.x - offsetX;
        position.z = playerPosition.z - offsetZ;
        position.y = playerPosition.y + verticDistance;
    }

    private float calculateHorizontalDistance() {
        return (float) (distanceFromPlayer * Math.cos(Math.toRadians(rotation.x)));
    }

    private float calculateVerticalDistance() {
        return (float) (distanceFromPlayer * Math.sin(Math.toRadians(rotation.x)));
    }

    private void calculatePitch(float mouseDY) {
        float pitchChange = mouseDY * 0.1f;
        rotation.x -= pitchChange;
        if (rotation.x < 0) rotation.x = 0;
        else if (rotation.x > 90) rotation.x = 90;
    }

    private void calculateAngleAroundPlayer(float mouseDX) {
        float angleChange = mouseDX * 0.3f;
        angleAroundPlayer -= angleChange;
    }

    public Vector3f getPosition() { return position; }
    public Vector3f getRotation() { return rotation; }
}
