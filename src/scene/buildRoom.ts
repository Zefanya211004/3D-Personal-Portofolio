import * as THREE from "three";

export const ROOM_W = 4;
export const ROOM_H = 3;
export const ROOM_D = 4;

export function buildRoom() {
  const room = new THREE.Group();

  const floor_geo = new THREE.PlaneGeometry(ROOM_W, ROOM_D);
  const floor_mat = new THREE.MeshStandardMaterial({
    color: "#34384a",
    flatShading: true,
  });
  const floor = new THREE.Mesh(floor_geo, floor_mat);
  floor.rotation.x = THREE.MathUtils.degToRad(-90);
  room.add(floor);

  const wall_geo = new THREE.PlaneGeometry(ROOM_W, ROOM_H);
  const wall_mat = new THREE.MeshStandardMaterial({
    color: "#4a5068",
    flatShading: true,
  });

  const right_wall = new THREE.Mesh(wall_geo, wall_mat);
  right_wall.position.set(0, ROOM_H / 2, -ROOM_D / 2);
  room.add(right_wall);

  const left_wall = new THREE.Mesh(wall_geo, wall_mat);
  left_wall.position.set(0, ROOM_H / 2, ROOM_D / 2);
  room.add(left_wall);

  const back_wall = new THREE.Mesh(wall_geo, wall_mat);
  back_wall.rotation.y = THREE.MathUtils.degToRad(90);
  back_wall.position.set(-ROOM_W / 2, ROOM_H / 2, 0);
  room.add(back_wall);

  const dispose = () => {
    floor_geo.dispose();
    floor_mat.dispose();
    wall_geo.dispose();
    wall_mat.dispose();
  };

  return { room, dispose };
}
