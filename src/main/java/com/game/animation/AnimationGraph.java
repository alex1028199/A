package com.game.animation;

import org.joml.Matrix4f;
import java.util.HashMap;
import java.util.Map;

public class AnimationGraph {
    private final Map<AnimationState, Animation> animations;
    private AnimationState currentState;
    private final Animator animator;

    public AnimationGraph() {
        this.animations = new HashMap<>();
        this.animator = new Animator();
        this.currentState = AnimationState.IDLE;
    }

    public void addAnimation(AnimationState state, Animation animation) {
        animations.put(state, animation);
        if (state == currentState) {
            animator.doAnimation(animation);
        }
    }

    public void setState(AnimationState newState) {
        if (this.currentState != newState) {
            this.currentState = newState;
            animator.doAnimation(animations.get(newState));
        }
    }

    public void update(float dt) {
        animator.update(dt);
    }

    public Map<String, Matrix4f> getCurrentPose() {
        return animator.calculateCurrentAnimationPose();
    }
}
