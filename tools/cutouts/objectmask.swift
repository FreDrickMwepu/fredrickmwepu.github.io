// Usage: swiftc -O -o objectmask objectmask.swift && ./objectmask <image> <out.png>
// Lifts the main subject (any object, not just people) with macOS Vision and writes a grey mask
// the same size as the image. Pair it with tone.py to make a themed cutout.
import Foundation
import Vision
import CoreImage

let args = CommandLine.arguments
let handler = VNImageRequestHandler(url: URL(fileURLWithPath: args[1]), options: [:])
let request = VNGenerateForegroundInstanceMaskRequest()
do { try handler.perform([request]) } catch { print("ERROR \(error)"); exit(1) }
guard let obs = request.results?.first else { print("NO SUBJECT"); exit(2) }

let buf = try obs.generateScaledMaskForImage(forInstances: obs.allInstances, from: handler)
let gray = CGColorSpace(name: CGColorSpace.linearGray)!
try CIContext().writePNGRepresentation(of: CIImage(cvPixelBuffer: buf), to: URL(fileURLWithPath: args[2]),
                                       format: .L8, colorSpace: gray)
print("instances \(obs.allInstances.count) -> \(args[2])")
