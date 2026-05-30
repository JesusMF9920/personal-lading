/* Rotación de la palabra de rol en el subtítulo del hero. */
export function initRoles(): void {
  const roleEls = Array.from(
    document.querySelectorAll<HTMLElement>(".roles .role"),
  );
  if (!roleEls.length) return;
  let ri = 0;
  roleEls[0]?.classList.add("on");
  setInterval(() => {
    roleEls[ri]?.classList.remove("on");
    ri = (ri + 1) % roleEls.length;
    roleEls[ri]?.classList.add("on");
  }, 2200);
}
