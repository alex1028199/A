package com.game.animation;

import org.joml.Matrix4f;
import org.joml.Quaternionf;
import org.joml.Vector3f;

import java.util.HashMap;
import java.util.Map;

public class Animator {
    private Animation currentAnimation;
    private float animationTime;

    public void doAnimation(Animation animation) {
        this.animationTime = 0;
        this.currentAnimation = animation;
    }

    public void update(float dt) {
        if (currentAnimation == null) return;
        animationTime += dt;
        if (animationTime > currentAnimation.getLength()) {
            animationTime %= currentAnimation.getLength();
        }
    }

    public Map<String, Matrix4f> calculateCurrentAnimationPose() {
        Keyframe[] frames = getPreviousAndNextFrames();
        float progression = calculateProgression(frames[0], frames[1]);
        return interpolatePoses(frames[0], frames[1], progression);
    }

    private Keyframe[] getPreviousAndNextFrames() {
        Keyframe[] allFrames = currentAnimation.getKeyframes();
        Keyframe previousFrame = allFrames[0];
        Keyframe nextFrame = allFrames[0];
        for (int i = 1; i < allFrames.length; i++) {
            nextFrame = allFrames[i];
            if (nextFrame.time() > animationTime) {
                break;
            }
            previousFrame = allFrames[i];
        }
        return new Keyframe[]{previousFrame, nextFrame};
    }

    private float calculateProgression(Keyframe previousFrame, Keyframe nextFrame) {
        float totalTime = nextFrame.time() - previousFrame.time();
        float currentTime = animationTime - previousFrame.time();
        return currentTime / totalTime;
    }

    private Map<String, Matrix4f> interpolatePoses(Keyframe previousFrame, Keyframe nextFrame, float progression) {
        Map<String, Matrix4f> currentPose = new HashMap<>();
        for (String jointName : previousFrame.jointTransforms().keySet()) {
            JointTransform previousTransform = previousFrame.jointTransforms().get(jointName);
            JointTransform nextTransform = nextFrame.jointTransforms().get(jointName);
            JointTransform interpolatedTransform = interpolate(previousTransform, nextTransform, progression);
            currentPose.put(jointName, interpolatedTransform.getLocalTransform());
        }
        return currentPose;
    }

    private JointTransform interpolate(JointTransform frame1, JointTransform frame2, float progression) {
        Vector3f pos = new Vector3f();
        frame1.position().lerp(frame2.position(), progression, pos);
        Quaternionf rot = new Quaternionf();
        frame1.rotation().slerp(frame2.rotation(), progression, rot);
        return new JointTransform(pos, rot);
    }
}
