import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Camera, CheckCircle2, AlertCircle, Zap, Trophy } from 'lucide-react';

// MediaPipe Pose connections
const POSE_CONNECTIONS = [
  [11, 12], [11, 13], [13, 15], [12, 14], [14, 16],
  [11, 23], [12, 24], [23, 24],
  [23, 25], [25, 27], [24, 26], [26, 28],
  [15, 17], [15, 19], [17, 19],
  [16, 18], [16, 20], [18, 20],
];
const KEY_JOINTS = [11, 12, 13, 14, 15, 16, 23, 24, 25, 26, 27, 28];

function calcAngle(a, b, c) {
  if (!a || !b || !c) return null;
  const radians = Math.atan2(c.y - b.y, c.x - b.x) - Math.atan2(a.y - b.y, a.x - b.x);
  let angle = Math.abs((radians * 180) / Math.PI);
  if (angle > 180) angle = 360 - angle;
  return angle;
}

function detectRep(lm, exerciseType, stateRef) {
  if (!lm || lm.length < 29) return { repCounted: false, feedback: "Get into frame", formScore: 80 };

  const state = stateRef.current;

  if (exerciseType === 'pushups') {
    const leftAngle = calcAngle(lm[11], lm[13], lm[15]); // left shoulder-elbow-wrist
    const rightAngle = calcAngle(lm[12], lm[14], lm[16]); // right
    const angle = leftAngle && rightAngle ? (leftAngle + rightAngle) / 2 : leftAngle || rightAngle;
    if (!angle) return { repCounted: false, feedback: "Show arms to camera", formScore: 60 };
    
    if (angle < 90 && state.phase !== 'down') {
      stateRef.current = { ...state, phase: 'down' };
      return { repCounted: false, feedback: "Good! Push up now ↑", formScore: 85 };
    }
    if (angle > 160 && state.phase === 'down') {
      stateRef.current = { ...state, phase: 'up' };
      return { repCounted: true, feedback: "Rep counted! 💪", formScore: 100 };
    }
    return { repCounted: false, feedback: angle < 120 ? "Keep going down ↓" : "Lower down slowly ↓", formScore: 80 };
  }

  if (exerciseType === 'squats') {
    const leftAngle = calcAngle(lm[23], lm[25], lm[27]);  // hip-knee-ankle
    const rightAngle = calcAngle(lm[24], lm[26], lm[28]);
    const angle = leftAngle && rightAngle ? (leftAngle + rightAngle) / 2 : leftAngle || rightAngle;
    if (!angle) return { repCounted: false, feedback: "Show full legs", formScore: 60 };

    if (angle < 100 && state.phase !== 'down') {
      stateRef.current = { ...state, phase: 'down' };
      return { repCounted: false, feedback: "Drive up! ↑", formScore: 90 };
    }
    if (angle > 160 && state.phase === 'down') {
      stateRef.current = { ...state, phase: 'up' };
      return { repCounted: true, feedback: "Squat counted! 🔥", formScore: 100 };
    }
    return { repCounted: false, feedback: angle < 130 ? "Hold... push up!" : "Squat down ↓", formScore: 80 };
  }

  if (exerciseType === 'situps') {
    const hipAngle = calcAngle(lm[11], lm[23], lm[25]); // shoulder-hip-knee
    if (!hipAngle) return { repCounted: false, feedback: "Show full body", formScore: 60 };

    if (hipAngle < 80 && state.phase !== 'up') {
      stateRef.current = { ...state, phase: 'up' };
      return { repCounted: false, feedback: "Lower back down ↓", formScore: 90 };
    }
    if (hipAngle > 140 && state.phase === 'up') {
      stateRef.current = { ...state, phase: 'down' };
      return { repCounted: true, feedback: "Sit-up counted! 🎯", formScore: 100 };
    }
    return { repCounted: false, feedback: hipAngle < 110 ? "Back down..." : "Crunch up ↑", formScore: 80 };
  }

  if (exerciseType === 'lunge') {
    const leftAngle = calcAngle(lm[23], lm[25], lm[27]);
    if (!leftAngle) return { repCounted: false, feedback: "Show full body", formScore: 60 };
    if (leftAngle < 100 && state.phase !== 'down') {
      stateRef.current = { ...state, phase: 'down' };
      return { repCounted: false, feedback: "Drive up! ↑", formScore: 90 };
    }
    if (leftAngle > 160 && state.phase === 'down') {
      stateRef.current = { ...state, phase: 'up' };
      return { repCounted: true, feedback: "Lunge counted! ⚡", formScore: 100 };
    }
    return { repCounted: false, feedback: "Step & lunge deep ↓", formScore: 80 };
  }

  if (exerciseType === 'jumping_jacks') {
    const leftWrist = lm[15];
    const rightWrist = lm[16];
    const leftShoulder = lm[11];
    if (!leftWrist || !rightWrist || !leftShoulder) return { repCounted: false, feedback: "Show upper body", formScore: 70 };
    const armsUp = leftWrist.y < leftShoulder.y;
    if (armsUp && state.phase !== 'up') {
      stateRef.current = { ...state, phase: 'up' };
      return { repCounted: false, feedback: "Arms down! ↓", formScore: 90 };
    }
    if (!armsUp && state.phase === 'up') {
      stateRef.current = { ...state, phase: 'down' };
      return { repCounted: true, feedback: "Jack counted! 🌟", formScore: 100 };
    }
    return { repCounted: false, feedback: armsUp ? "Arms down ↓" : "Arms up! ↑", formScore: 80 };
  }

  if (exerciseType === 'burpees') {
    const nose = lm[0];
    const leftHip = lm[23];
    if (!nose || !leftHip) return { repCounted: false, feedback: "Show full body", formScore: 60 };
    const bodyLow = nose.y > 0.7;
    if (bodyLow && state.phase !== 'down') {
      stateRef.current = { ...state, phase: 'down' };
      return { repCounted: false, feedback: "Jump up! ↑", formScore: 90 };
    }
    if (!bodyLow && state.phase === 'down') {
      stateRef.current = { ...state, phase: 'up' };
      return { repCounted: true, feedback: "Burpee counted! 💥", formScore: 100 };
    }
    return { repCounted: false, feedback: bodyLow ? "Jump up!" : "Drop down ↓", formScore: 80 };
  }

  return { repCounted: false, feedback: "Tracking...", formScore: 80 };
}

function drawSkeleton(ctx, landmarks, formScore, width, height) {
  if (!landmarks || landmarks.length === 0) return;
  const lineColor = formScore > 80 ? 'rgba(74,255,145,0.8)' : 'rgba(245,200,66,0.8)';
  const jointColor = formScore > 80 ? '#4aff91' : '#f5c842';

  ctx.lineWidth = 3;
  ctx.shadowBlur = 10;

  for (const [s, e] of POSE_CONNECTIONS) {
    const a = landmarks[s], b = landmarks[e];
    if (!a || !b || a.visibility < 0.5 || b.visibility < 0.5) continue;
    ctx.strokeStyle = lineColor;
    ctx.shadowColor = lineColor;
    ctx.beginPath();
    ctx.moveTo(a.x * width, a.y * height);
    ctx.lineTo(b.x * width, b.y * height);
    ctx.stroke();
  }

  for (let i = 0; i < landmarks.length; i++) {
    const lm = landmarks[i];
    if (!lm || lm.visibility < 0.5) continue;
    const isKey = KEY_JOINTS.includes(i);
    ctx.beginPath();
    ctx.arc(lm.x * width, lm.y * height, isKey ? 7 : 3, 0, Math.PI * 2);
    ctx.fillStyle = isKey ? jointColor : 'rgba(255,255,255,0.7)';
    ctx.shadowColor = isKey ? jointColor : 'transparent';
    ctx.shadowBlur = isKey ? 14 : 0;
    ctx.fill();
  }
  ctx.shadowBlur = 0;
}

export default function CameraTracker({ exercise, onRepCounted }) {
  const videoRef = useRef(null);
  const overlayCanvasRef = useRef(null);
  const poseRef = useRef(null);
  const cameraRef = useRef(null);
  const repStateRef = useRef({ phase: 'up' });

  const [isActive, setIsActive] = useState(false);
  const [feedback, setFeedback] = useState("Ready to track");
  const [formScore, setFormScore] = useState(80);
  const [landmarksDetected, setLandmarksDetected] = useState(false);
  const [repFlash, setRepFlash] = useState(false);

  const onResults = useCallback((results) => {
    const canvas = overlayCanvasRef.current;
    const video = videoRef.current;
    if (!canvas || !video) return;

    const ctx = canvas.getContext('2d');
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (results.poseLandmarks) {
      setLandmarksDetected(true);
      const { repCounted, feedback: fb, formScore: fs } = detectRep(
        results.poseLandmarks,
        exercise.type,
        repStateRef
      );

      setFeedback(fb);
      setFormScore(fs);
      drawSkeleton(ctx, results.poseLandmarks, fs, canvas.width, canvas.height);

      if (repCounted) {
        setRepFlash(true);
        setTimeout(() => setRepFlash(false), 600);
        onRepCounted();
      }
    } else {
      setLandmarksDetected(false);
      setFeedback("Move into frame — full body visible");
      drawSkeleton(ctx, [], 80, canvas.width, canvas.height);
    }
  }, [exercise.type, onRepCounted]);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480, facingMode: 'user' }
      });

      videoRef.current.srcObject = stream;
      await videoRef.current.play();
      setIsActive(true);
      setFeedback(`Tracking ${exercise.name}...`);
      repStateRef.current = { phase: 'up' };

      if (window.Pose) {
        const pose = new window.Pose({
          locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`
        });
        pose.setOptions({
          modelComplexity: 1,
          smoothLandmarks: true,
          enableSegmentation: false,
          minDetectionConfidence: 0.5,
          minTrackingConfidence: 0.5,
        });
        pose.onResults(onResults);
        poseRef.current = pose;

        if (window.Camera) {
          const camera = new window.Camera(videoRef.current, {
            onFrame: async () => {
              if (poseRef.current && videoRef.current) {
                await poseRef.current.send({ image: videoRef.current });
              }
            },
            width: 640,
            height: 480,
          });
          camera.start();
          cameraRef.current = camera;
        }
      }
    } catch (err) {
      console.error("Camera error:", err);
      setFeedback("Camera access denied. Please allow camera.");
    }
  };

  const stopCamera = () => {
    cameraRef.current?.stop();
    poseRef.current?.close();
    cameraRef.current = null;
    poseRef.current = null;
    const stream = videoRef.current?.srcObject;
    stream?.getTracks().forEach(t => t.stop());
    setIsActive(false);
    setLandmarksDetected(false);
  };

  useEffect(() => () => stopCamera(), []);

  const scoreColor = formScore >= 100 ? 'text-accent-green' : formScore > 70 ? 'text-accent-green' : 'text-pact-amber';
  const scoreBg = formScore > 70 ? 'bg-accent-green/15 border-accent-green/20' : 'bg-pact-amber/15 border-pact-amber/20';

  return (
    <div className={`relative rounded-2xl overflow-hidden border bg-bg-dark transition-all duration-300 ${repFlash ? 'border-accent-green shadow-[0_0_30px_rgba(74,255,145,0.5)]' : 'border-border'}`}>
      <video
        ref={videoRef}
        autoPlay playsInline muted
        className={`w-full aspect-video object-cover ${!isActive ? 'hidden' : 'block'}`}
        style={{ transform: 'scaleX(-1)' }}
      />

      {isActive && (
        <canvas
          ref={overlayCanvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ transform: 'scaleX(-1)' }}
        />
      )}

      {/* Rep flash overlay */}
      {repFlash && (
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
          <div className="text-6xl font-black text-accent-green drop-shadow-2xl animate-bounce">+{exercise.coinRate} 🪙</div>
        </div>
      )}

      {!isActive && (
        <div className="w-full aspect-video flex flex-col items-center justify-center bg-code-bg gap-4">
          <div className="w-16 h-16 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center">
            <Camera className="w-8 h-8 text-accent" />
          </div>
          <div className="text-center px-6">
            <p className="text-text-primary font-bold mb-1">AI Pose Tracking</p>
            <p className="text-text-secondary text-xs">Real-time skeleton + automatic rep counting</p>
          </div>
          <button
            onClick={startCamera}
            className="px-8 py-2.5 rounded-full bg-accent text-white font-bold hover:brightness-110 transition-all shadow-[0_0_20px_rgba(170,59,255,0.4)]"
          >
            Start Camera
          </button>
        </div>
      )}

      {isActive && (
        <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-3">
          <div className="flex justify-center">
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold backdrop-blur-sm ${scoreBg} ${scoreColor}`}>
              <Zap className="w-3 h-3" />
              {feedback}
            </div>
          </div>
          <div className="flex items-end justify-between">
            <div className="flex items-center gap-1.5 px-2 py-1 rounded-full text-[10px] font-bold backdrop-blur-sm"
              style={{ background: 'rgba(0,0,0,0.5)' }}>
              <span className={`w-1.5 h-1.5 rounded-full ${landmarksDetected ? 'bg-accent-green animate-pulse' : 'bg-red-400'}`} />
              <span className={landmarksDetected ? 'text-accent-green' : 'text-red-400'}>
                {landmarksDetected ? 'Skeleton Live' : 'No pose detected'}
              </span>
            </div>
            <button
              onClick={stopCamera}
              className="pointer-events-auto px-4 py-1.5 rounded-full bg-red-500/80 text-white text-sm font-bold hover:bg-red-600 transition-all"
            >
              Stop
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
