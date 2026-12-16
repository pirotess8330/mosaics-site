"""Create review derivatives from already downloaded, verified originals.
Run: python scripts/prepare-preview-media.py /private/approved-source-directory
Source originals stay unchanged. No network, Drive sharing, AI or public uploads.
"""
from pathlib import Path
from PIL import Image
import hashlib,json,sys
root=Path(__file__).resolve().parents[1]
source=Path(sys.argv[1]).resolve()
manifest=json.loads((root/'src/data/preview-media.json').read_text())
for record in manifest['assets']:
 original=source/record['sourceFilename']
 assert hashlib.sha256(original.read_bytes()).hexdigest()==record['sourceSha256'],original.name+' original hash mismatch'
 image=Image.open(original);assert list(image.size)==record['sourceDimensions']
 for derivative in record['derivatives']:
  target=root/'public'/derivative['path'].lstrip('/');target.parent.mkdir(parents=True,exist_ok=True)
  copy=image.copy();copy.thumbnail((derivative['width'],derivative['height']),Image.Resampling.LANCZOS)
  copy.save(target,'WEBP',quality=91,method=6)
  assert hashlib.sha256(target.read_bytes()).hexdigest()==derivative['sha256'],target.name+' derivative toolchain differs'
print('Verified20 versioned review derivatives. Original artwork preserved; no publication performed.')
