import React, { useState } from 'react';

export interface Scene {
  id: string;
  description: string;
  status?: 'pending' | 'approved' | 'denied';
}

interface SceneApprovalProps {
  initialScenes: Scene[];
  onChange?: (scenes: Scene[]) => void;
}

export function SceneApproval({ initialScenes, onChange }: SceneApprovalProps) {
  const [scenes, setScenes] = useState<Scene[]>(initialScenes);

  const handleStatus = (id: string, status: 'approved' | 'denied') => {
    setScenes((prev) => {
      const updated = prev.map((scene) =>
        scene.id === id ? { ...scene, status } : scene,
      );
      onChange?.(updated);
      return updated;
    });
  };

  return (
    <div>
      {scenes.map((scene) => (
        <div
          key={scene.id}
          data-testid="scene-item"
          className="mb-4 rounded border p-2"
        >
          <p>{scene.description}</p>
          <div className="mt-2 space-x-2">
            <button
              className="rounded bg-green-500 px-2 py-1 text-white disabled:opacity-50"
              disabled={scene.status === 'approved'}
              onClick={() => handleStatus(scene.id, 'approved')}
            >
              Approve
            </button>
            <button
              className="rounded bg-red-500 px-2 py-1 text-white disabled:opacity-50"
              disabled={scene.status === 'denied'}
              onClick={() => handleStatus(scene.id, 'denied')}
            >
              Deny
            </button>
            {scene.status ? (
              <span data-testid="scene-status" className="ml-2 capitalize">
                {scene.status}
              </span>
            ) : null}
          </div>
        </div>
      ))}
    </div>
  );
}
