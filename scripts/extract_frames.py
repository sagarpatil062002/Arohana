import cv2
import os

cap = cv2.VideoCapture('C:/Users/sagar/.gemini/antigravity-ide/brain/4d6b2b73-755b-4732-89bf-391e84fd2b75/scratch/atoll_work.mp4')
fps = cap.get(cv2.CAP_PROP_FPS)
total = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
print(f"FPS: {fps}, Total frames: {total}")

step = max(1, total // 8)
saved = 0
for i in range(0, total, step):
    cap.set(cv2.CAP_PROP_POS_FRAMES, i)
    ret, frame = cap.read()
    if ret:
        cv2.imwrite(f'C:/Users/sagar/.gemini/antigravity-ide/brain/4d6b2b73-755b-4732-89bf-391e84fd2b75/scratch/frame_{saved}.jpg', frame)
        saved += 1
cap.release()
print(f"Successfully saved {saved} frames")
