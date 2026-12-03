import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const alt = 'NitroUI Directory — discover open-source packages for your next project';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const dmSansRegular = await readFile(join(process.cwd(), 'app/fonts/dm-sans-regular.woff'));
const dmSansBold = await readFile(join(process.cwd(), 'app/fonts/dm-sans-bold.woff'));

export default async function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        backgroundColor: '#f3f0e8',
        color: '#4b3027',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: 'DM Sans',
        height: '100%',
        padding: '56px 72px',
        position: 'relative',
        width: '100%',
      }}>
      <div
        style={{
          border: '1px solid #e4d5c8',
          display: 'flex',
          inset: '20px',
          position: 'absolute',
        }}
      />
      <div
        style={{
          alignItems: 'center',
          display: 'flex',
          justifyContent: 'space-between',
        }}>
        <div style={{ alignItems: 'center', display: 'flex', gap: '14px' }}>
          <svg width="48" height="36" viewBox="8 12 32 23" fill="#ff5a0b">
            <rect x="8" y="12" width="8" height="2" rx="1" />
            <rect x="20" y="12" width="20" height="2" rx="1" />
            <rect x="8" y="15" width="8" height="2" rx="1" />
            <rect x="20" y="15" width="14" height="2" rx="1" />
            <rect x="8" y="21" width="8" height="2" rx="1" />
            <rect x="20" y="21" width="20" height="2" rx="1" />
            <rect x="8" y="24" width="8" height="2" rx="1" />
            <rect x="20" y="24" width="11" height="2" rx="1" />
            <rect x="8" y="30" width="8" height="2" rx="1" />
            <rect x="20" y="30" width="20" height="2" rx="1" />
            <rect x="8" y="33" width="8" height="2" rx="1" />
            <rect x="20" y="33" width="16" height="2" rx="1" />
          </svg>
          <span style={{ display: 'flex', fontSize: '28px', fontWeight: 700 }}>
            NitroUI <span style={{ color: '#7a685e', marginLeft: '7px' }}>Directory</span>
          </span>
        </div>
        <span
          style={{
            border: '1px solid #e4d5c8',
            borderRadius: '999px',
            color: '#7a685e',
            display: 'flex',
            fontFamily: 'monospace',
            fontSize: '14px',
            letterSpacing: '0.5px',
            padding: '10px 16px',
          }}>
          OPEN SOURCE
        </span>
      </div>
      <div
        style={{
          alignItems: 'center',
          display: 'flex',
          flex: 1,
          justifyContent: 'space-between',
        }}>
        <div style={{ display: 'flex', flexDirection: 'column', width: '58%' }}>
          <span
            style={{
              color: '#e65a18',
              display: 'flex',
              fontFamily: 'monospace',
              fontSize: '17px',
              letterSpacing: '0.5px',
              marginBottom: '18px',
            }}>
            YOUR NEXT PROJECT STARTS HERE
          </span>
          <span
            style={{
              color: '#4b3027',
              display: 'flex',
              fontFamily: 'DM Sans',
              fontSize: '82px',
              fontWeight: 700,
              lineHeight: 1,
            }}>
            NitroUI
          </span>
          <span
            style={{
              color: '#7a685e',
              display: 'flex',
              fontFamily: 'DM Sans',
              fontSize: '82px',
              fontWeight: 400,
              lineHeight: 1.05,
            }}>
            Directory
          </span>
          <span
            style={{
              color: '#7a685e',
              display: 'flex',
              fontSize: '23px',
              lineHeight: 1.4,
              marginTop: '22px',
              maxWidth: '560px',
            }}>
            Discover open-source packages and tools.
          </span>
        </div>
        <div
          style={{
            backgroundColor: '#faf8f3',
            border: '1px solid #e4d5c8',
            display: 'flex',
            flexDirection: 'column',
            gap: '15px',
            padding: '20px',
            width: '350px',
          }}>
          <div
            style={{
              alignItems: 'center',
              border: '1px solid #e4d5c8',
              color: '#7a685e',
              display: 'flex',
              fontSize: '15px',
              gap: '10px',
              padding: '12px 14px',
            }}>
            <span
              style={{
                border: '2px solid #e0b07a',
                borderRadius: '50%',
                display: 'flex',
                height: '12px',
                width: '12px',
              }}
            />
            Search packages...
          </div>
          {['Packages', 'UI components', 'Developer tools'].map((label, index) => (
            <div
              key={label}
              style={{
                alignItems: 'center',
                border: '1px solid #e4d5c8',
                display: 'flex',
                justifyContent: 'space-between',
                padding: '13px 15px',
              }}>
              <span style={{ color: '#4b3027', display: 'flex', fontSize: '17px' }}>{label}</span>
              <span
                style={{
                  backgroundColor: index === 0 ? '#ffeadb' : '#f3f0e8',
                  borderRadius: '999px',
                  display: 'flex',
                  height: '12px',
                  width: '42px',
                }}
              />
            </div>
          ))}
        </div>
      </div>
      <div
        style={{
          alignItems: 'center',
          borderTop: '1px solid #e4d5c8',
          color: '#7a685e',
          display: 'flex',
          fontFamily: 'monospace',
          fontSize: '15px',
          justifyContent: 'space-between',
          paddingTop: '17px',
        }}>
        <span>Browse · Compare · Build</span>
        <span style={{ color: '#4b3027' }}>NITRO.DIRECTORY</span>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: 'DM Sans', data: dmSansRegular, style: 'normal', weight: 400 },
        { name: 'DM Sans', data: dmSansBold, style: 'normal', weight: 700 },
      ],
    }
  );
}
