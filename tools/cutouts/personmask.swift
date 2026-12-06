// Usage: swift personmask.swift <image> <outPrefix>
// Writes <outPrefix>_<i>.png (grey mask, full image size) for every person Vision finds,
// and prints each instance's index, area share and centroid so the right person can be picked.
import Foundation
import Vision
import CoreImage

let args = CommandLine.arguments
let input = URL(fileURLWithPath: args[1])
let prefix = args[2]

let handler = VNImageRequestHandler(url: input, options: [:])
let request = VNGeneratePersonInstanceMaskRequest()
do { try handler.perform([request]) } catch { print("ERROR \(error)"); exit(1) }
guard let obs = request.results?.first else { print("NO PERSON"); exit(2) }

let ctx = CIContext()
let gray = CGColorSpace(name: CGColorSpace.linearGray)!
for inst in obs.allInstances.sorted() {
    let buf = try obs.generateScaledMaskForImage(forInstances: IndexSet(integer: inst), from: handler)
    CVPixelBufferLockBaseAddress(buf, .readOnly)
    let w = CVPixelBufferGetWidth(buf), h = CVPixelBufferGetHeight(buf)
    let rowBytes = CVPixelBufferGetBytesPerRow(buf)
    let base = CVPixelBufferGetBaseAddress(buf)!
    var sum = 0.0, sx = 0.0, sy = 0.0
    for y in stride(from: 0, to: h, by: 4) {
        let row = base.advanced(by: y * rowBytes).assumingMemoryBound(to: Float32.self)
        for x in stride(from: 0, to: w, by: 4) {
            let v = Double(row[x]); sum += v; sx += v * Double(x); sy += v * Double(y)
        }
    }
    CVPixelBufferUnlockBaseAddress(buf, .readOnly)
    let share = sum / Double((w / 4) * (h / 4))
    let cx = sum > 0 ? sx / sum / Double(w) : 0, cy = sum > 0 ? sy / sum / Double(h) : 0
    let out = URL(fileURLWithPath: "\(prefix)_\(inst).png")
    try ctx.writePNGRepresentation(of: CIImage(cvPixelBuffer: buf), to: out, format: .L8, colorSpace: gray)
    print(String(format: "instance %d  area %.3f  centre x %.2f y %.2f  -> %@", inst, share, cx, cy, out.lastPathComponent))
}
