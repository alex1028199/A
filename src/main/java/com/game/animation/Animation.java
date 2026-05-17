package com.game.animation;

public class Animation {
    private final float length; // in seconds
    private final Keyframe[] keyframes;

    public Animation(float length, Keyframe[] keyframes) {
        this.length = length;
        this.keyframes = keyframes;
    }

    public float getLength() { return length; }
    public Keyframe[] getKeyframes() { return keyframes; }
}
