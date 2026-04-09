import { isAbsolute, join, normalize } from 'path';

export function resolveUploadDir(): string {
  const explicit = process.env.UPLOAD_DIR?.trim();
  if (explicit) {
    return isAbsolute(explicit) ? normalize(explicit) : normalize(join(process.cwd(), explicit));
  }

  // Render pode informar o ponto de montagem de disco por variável.
  const renderDiskMount = process.env.RENDER_DISK_MOUNT_PATH?.trim();
  if (renderDiskMount) {
    return normalize(join(renderDiskMount, 'uploads'));
  }

  return normalize(join(process.cwd(), 'uploads'));
}
