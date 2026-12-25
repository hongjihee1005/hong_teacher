"""창체 수업 기록장 project/changche/log.html — 연간 계획표(이 기기 hj-cc-plan-v1)를 읽어 한 수업을 표시하고 남은 시간을 셈. 원본 log/(page.html·log.css·log.js·xlsx.js) + plan/(core.js·plan.css).
기록은 이 기기 hj-cc-log-v1에만. python3 build_log.py"""
import build_plan
from build_bell import OUT, rd

def main(sets=None, dz=None):
    d, z = dz or build_plan.data(sets)
    build_plan.page('log', (('CSS', rd('plan/plan.css') + rd('log/log.css')), ('DATA', d), ('ZIP', z), ('ART', rd('art/core.js').replace('</script', '<\\/script')),
                            ('XLSX', rd('log/xlsx.js')), ('JS', build_plan.script('log/log.js'))), OUT / 'log.html')
    print('수업 기록장 log.html')

if __name__ == '__main__': main()
