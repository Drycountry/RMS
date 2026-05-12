$dataPath = Join-Path $PSScriptRoot '..\user_data\rms-data.json'
if (-not (Test-Path $dataPath)) {
  $json = [pscustomobject]@{
    softwareList = @(
      [pscustomobject]@{
        id = 'SW-001'
        name = '订单管理系统'
        code = 'OMS'
      }
    )
    requirements = @(
      [pscustomobject]@{ id = 'RQ-0001'; name = '用户登录功能'; softwareId = 'SW-001'; taskId = 'RW-0001' }
      [pscustomobject]@{ id = 'RQ-0002'; name = '订单查询功能'; softwareId = 'SW-001'; taskId = 'RW-0001' }
      [pscustomobject]@{ id = 'RQ-0003'; name = '订单创建功能'; softwareId = 'SW-001'; taskId = 'RW-0002' }
      [pscustomobject]@{ id = 'RQ-0004'; name = '订单修改功能'; softwareId = 'SW-001'; taskId = 'RW-0002' }
      [pscustomobject]@{ id = 'RQ-0005'; name = '订单删除功能'; softwareId = 'SW-001'; taskId = 'RW-0003' }
    )
    modules = @(
      [pscustomobject]@{ id = 'MOD-001'; name = '用户管理模块'; softwareId = 'SW-001'; requirementId = 'RQ-0001' }
      [pscustomobject]@{ id = 'MOD-002'; name = '订单管理模块'; softwareId = 'SW-001'; requirementId = 'RQ-0002' }
      [pscustomobject]@{ id = 'MOD-003'; name = '报表统计模块'; softwareId = 'SW-001'; requirementId = 'RQ-0003' }
    )
    units = @(
      [pscustomobject]@{ id = 'XU-001'; name = '登录验证单元'; softwareId = 'SW-001'; moduleId = 'MOD-001'; requirementId = 'RQ-0001' }
      [pscustomobject]@{ id = 'XU-002'; name = '用户信息管理单元'; softwareId = 'SW-001'; moduleId = 'MOD-001'; requirementId = 'RQ-0001' }
      [pscustomobject]@{ id = 'XU-003'; name = '订单查询单元'; softwareId = 'SW-001'; moduleId = 'MOD-002'; requirementId = 'RQ-0002' }
      [pscustomobject]@{ id = 'XU-004'; name = '订单创建单元'; softwareId = 'SW-001'; moduleId = 'MOD-002'; requirementId = 'RQ-0003' }
      [pscustomobject]@{ id = 'XU-005'; name = '数据统计单元'; softwareId = 'SW-001'; moduleId = 'MOD-003' }
    )
    codeUnits = @(
      [pscustomobject]@{ id = 'CU-001'; name = 'LoginController'; softwareId = 'SW-001'; designUnitId = 'XU-001'; internalId = 'internal-cu-001' }
      [pscustomobject]@{ id = 'CU-002'; name = 'UserService'; softwareId = 'SW-001'; designUnitId = 'XU-002'; internalId = 'internal-cu-002' }
      [pscustomobject]@{ id = 'CU-003'; name = 'OrderQueryDao'; softwareId = 'SW-001'; designUnitId = 'XU-003'; internalId = 'internal-cu-003' }
      [pscustomobject]@{ id = 'CU-004'; name = 'OrderCreateService'; softwareId = 'SW-001'; designUnitId = 'XU-004'; internalId = 'internal-cu-004' }
      [pscustomobject]@{ id = 'CU-005'; name = 'StatisticsUtil'; softwareId = 'SW-001'; designUnitId = 'XU-005'; internalId = 'internal-cu-005' }
    )
    unitTests = @(
      [pscustomobject]@{ id = 'TU-001'; name = '登录验证测试'; softwareId = 'SW-001'; codeUnitId = 'CU-001' }
      [pscustomobject]@{ id = 'TU-002'; name = '用户信息测试'; softwareId = 'SW-001'; codeUnitId = 'CU-002' }
      [pscustomobject]@{ id = 'TU-003'; name = '订单查询测试'; softwareId = 'SW-001'; codeUnitId = 'CU-003' }
    )
    integrationTests = @(
      [pscustomobject]@{ id = 'TIU-001'; name = '用户模块集成测试'; softwareId = 'SW-001'; moduleId = 'MOD-001' }
      [pscustomobject]@{ id = 'TIU-002'; name = '订单模块集成测试'; softwareId = 'SW-001'; moduleId = 'MOD-002' }
    )
    configTests = @(
      [pscustomobject]@{ id = 'CTU-001'; name = '数据库配置测试'; softwareId = 'SW-001'; requirementId = 'RQ-0001' }
      [pscustomobject]@{ id = 'CTU-002'; name = '缓存配置测试'; softwareId = 'SW-001'; requirementId = 'RQ-0002' }
    )
    systemTests = @(
      [pscustomobject]@{ id = 'STU-001'; name = '用户登录系统测试'; softwareId = 'SW-001'; taskId = 'RW-0001' }
      [pscustomobject]@{ id = 'STU-002'; name = '订单管理全流程测试'; softwareId = 'SW-001'; taskId = 'RW-0002' }
    )
    tasks = @(
      [pscustomobject]@{ id = 'RW-0001'; name = '用户模块开发'; softwareId = 'SW-001'; source = '系统方案'; requirementType = '功能需求'; priority = '高'; status = '已设计'; createDate = '2024-01-01'; lastChangeDate = '2024-01-15'; isInitial = $true; changeStatus = '无'; modifyCount = 0 }
      [pscustomobject]@{ id = 'RW-0002'; name = '订单模块开发'; softwareId = 'SW-001'; source = '系统方案'; requirementType = '功能需求'; priority = '高'; status = '已接受'; createDate = '2024-01-01'; lastChangeDate = '2024-01-10'; isInitial = $true; changeStatus = '无'; modifyCount = 0 }
      [pscustomobject]@{ id = 'RW-0003'; name = '报表模块开发'; softwareId = 'SW-001'; source = '上级系统'; requirementType = '功能需求'; priority = '中'; status = '已接受'; createDate = '2024-01-01'; lastChangeDate = '2024-01-05'; isInitial = $true; changeStatus = '无'; modifyCount = 0 }
    )
    traces = [pscustomobject]@{
      requirementTask = @(
        [pscustomobject]@{ sourceId = 'RQ-0001'; targetId = 'RW-0001' }
        [pscustomobject]@{ sourceId = 'RQ-0002'; targetId = 'RW-0001' }
        [pscustomobject]@{ sourceId = 'RQ-0003'; targetId = 'RW-0002' }
        [pscustomobject]@{ sourceId = 'RQ-0004'; targetId = 'RW-0002' }
        [pscustomobject]@{ sourceId = 'RQ-0005'; targetId = 'RW-0003' }
      )
      moduleRequirement = @(
        [pscustomobject]@{ sourceId = 'MOD-001'; targetId = 'RQ-0001' }
        [pscustomobject]@{ sourceId = 'MOD-002'; targetId = 'RQ-0002' }
        [pscustomobject]@{ sourceId = 'MOD-003'; targetId = 'RQ-0003' }
      )
      unitModule = @(
        [pscustomobject]@{ sourceId = 'XU-001'; targetId = 'MOD-001' }
        [pscustomobject]@{ sourceId = 'XU-002'; targetId = 'MOD-001' }
        [pscustomobject]@{ sourceId = 'XU-003'; targetId = 'MOD-002' }
        [pscustomobject]@{ sourceId = 'XU-004'; targetId = 'MOD-002' }
        [pscustomobject]@{ sourceId = 'XU-005'; targetId = 'MOD-003' }
      )
      unitRequirement = @(
        [pscustomobject]@{ sourceId = 'XU-001'; targetId = 'RQ-0001' }
        [pscustomobject]@{ sourceId = 'XU-002'; targetId = 'RQ-0001' }
        [pscustomobject]@{ sourceId = 'XU-003'; targetId = 'RQ-0002' }
        [pscustomobject]@{ sourceId = 'XU-004'; targetId = 'RQ-0003' }
      )
      codeUnit = @(
        [pscustomobject]@{ sourceId = 'CU-001'; targetId = 'XU-001' }
        [pscustomobject]@{ sourceId = 'CU-002'; targetId = 'XU-002' }
        [pscustomobject]@{ sourceId = 'CU-003'; targetId = 'XU-003' }
        [pscustomobject]@{ sourceId = 'CU-004'; targetId = 'XU-004' }
        [pscustomobject]@{ sourceId = 'CU-005'; targetId = 'XU-005' }
      )
      codeUnitTest = @(
        [pscustomobject]@{ sourceId = 'CU-001'; targetId = 'TU-001' }
        [pscustomobject]@{ sourceId = 'CU-002'; targetId = 'TU-002' }
        [pscustomobject]@{ sourceId = 'CU-003'; targetId = 'TU-003' }
      )
      moduleIntegrationTest = @(
        [pscustomobject]@{ sourceId = 'MOD-001'; targetId = 'TIU-001' }
        [pscustomobject]@{ sourceId = 'MOD-002'; targetId = 'TIU-002' }
      )
      requirementConfigTest = @(
        [pscustomobject]@{ sourceId = 'RQ-0001'; targetId = 'CTU-001' }
        [pscustomobject]@{ sourceId = 'RQ-0002'; targetId = 'CTU-002' }
      )
      taskSystemTest = @(
        [pscustomobject]@{ sourceId = 'RW-0001'; targetId = 'STU-001' }
        [pscustomobject]@{ sourceId = 'RW-0002'; targetId = 'STU-002' }
      )
    }
    currentSoftwareId = 'SW-001'
  }
} else {
  $json = Get-Content $dataPath -Raw | ConvertFrom-Json
}

function Add-UniqueById {
  param($Collection, $Items)
  $Collection = @($Collection)
  $existing = @{}
  foreach ($item in $Collection) {
    if ($null -ne $item.id) {
      $existing[$item.id] = $true
    }
  }
  foreach ($item in $Items) {
    if (-not $existing.ContainsKey($item.id)) {
      $Collection += [pscustomobject]$item
      $existing[$item.id] = $true
    }
  }
  return ,$Collection
}

function Add-TraceUnique {
  param($Collection, $Items)
  $Collection = @($Collection)
  $existing = @{}
  foreach ($item in $Collection) {
    $existing["$($item.sourceId)|$($item.targetId)"] = $true
  }
  foreach ($item in $Items) {
    $key = "$($item.sourceId)|$($item.targetId)"
    if (-not $existing.ContainsKey($key)) {
      $Collection += [pscustomobject]$item
      $existing[$key] = $true
    }
  }
  return ,$Collection
}

$softwareList = @(
  @{ id='SW-0002'; name='星链遥测终端'; code='R1/002' },
  @{ id='SW-0003'; name='岸基分析平台'; code='R1/003' },
  @{ id='SW-0004'; name='星载协同指控台'; code='R1/004' }
)

$sw2Tasks = @(
  @{ id='RW-0016'; name='遥测链路健康检查'; source='内部分解'; requirementType='功能需求'; priority='中'; status='已接受'; createDate='2026/05/09'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0002'; isInitial=$true },
  @{ id='RW-0017'; name='遥测缓存队列管理'; source='系统方案'; requirementType='功能需求'; priority='中'; status='已设计'; createDate='2026/05/09'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0002'; isInitial=$true },
  @{ id='RW-0018'; name='异常断链自动重连'; source='上级系统'; requirementType='功能需求'; priority='高'; status='已实现'; createDate='2026/05/09'; lastChangeDate='2026/05/11'; changeStatus='修改'; modifyCount=1; softwareId='SW-0002'; isInitial=$false },
  @{ id='RW-0019'; name='设备时钟同步'; source='系统方案'; requirementType='功能需求'; priority='中'; status='已设计'; createDate='2026/05/10'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0002'; isInitial=$true },
  @{ id='RW-0020'; name='遥测数据完整性校验'; source='上级系统'; requirementType='功能需求'; priority='高'; status='已接受'; createDate='2026/05/10'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0002'; isInitial=$true },
  @{ id='RW-0021'; name='告警规则配置'; source='内部分解'; requirementType='功能需求'; priority='中'; status='已实现'; createDate='2026/05/10'; lastChangeDate='2026/05/12'; changeStatus='新增'; modifyCount=1; softwareId='SW-0002'; isInitial=$false },
  @{ id='RW-0022'; name='告警升级通知'; source='内部分解'; requirementType='功能需求'; priority='中'; status='已接受'; createDate='2026/05/10'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0002'; isInitial=$true },
  @{ id='RW-0023'; name='运行日志归档'; source='系统方案'; requirementType='功能需求'; priority='低'; status='已设计'; createDate='2026/05/10'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0002'; isInitial=$true },
  @{ id='RW-0024'; name='远程参数下发'; source='上级系统'; requirementType='功能需求'; priority='高'; status='已实现'; createDate='2026/05/11'; lastChangeDate='2026/05/12'; changeStatus='修改'; modifyCount=2; softwareId='SW-0002'; isInitial=$false },
  @{ id='RW-0025'; name='配置版本回滚'; source='系统方案'; requirementType='功能需求'; priority='中'; status='已接受'; createDate='2026/05/11'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0002'; isInitial=$true },
  @{ id='RW-0026'; name='多角色操作审计'; source='上级系统'; requirementType='非功能性需求'; priority='高'; status='已设计'; createDate='2026/05/11'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0002'; isInitial=$true },
  @{ id='RW-0027'; name='本地维护模式'; source='内部分解'; requirementType='功能需求'; priority='低'; status='已接受'; createDate='2026/05/11'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0002'; isInitial=$true },
  @{ id='RW-0028'; name='串口调试接口'; source='系统方案'; requirementType='功能需求'; priority='低'; status='已设计'; createDate='2026/05/12'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0002'; isInitial=$true },
  @{ id='RW-0029'; name='离线数据补传'; source='上级系统'; requirementType='功能需求'; priority='中'; status='已接受'; createDate='2026/05/12'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0002'; isInitial=$true },
  @{ id='RW-0069'; name='多通道遥测汇聚'; source='系统方案'; requirementType='功能需求'; priority='高'; status='已设计'; createDate='2026/05/12'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0002'; isInitial=$true },
  @{ id='RW-0070'; name='本地缓存清理策略'; source='内部分解'; requirementType='功能需求'; priority='中'; status='已接受'; createDate='2026/05/12'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0002'; isInitial=$true },
  @{ id='RW-0071'; name='遥测帧重组'; source='上级系统'; requirementType='功能需求'; priority='高'; status='已实现'; createDate='2026/05/12'; lastChangeDate='2026/05/12'; changeStatus='修改'; modifyCount=1; softwareId='SW-0002'; isInitial=$false },
  @{ id='RW-0072'; name='链路切换策略'; source='系统方案'; requirementType='功能需求'; priority='中'; status='已设计'; createDate='2026/05/12'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0002'; isInitial=$true },
  @{ id='RW-0073'; name='状态快照导出'; source='内部分解'; requirementType='功能需求'; priority='低'; status='已接受'; createDate='2026/05/12'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0002'; isInitial=$true },
  @{ id='RW-0074'; name='温控异常联动'; source='上级系统'; requirementType='功能需求'; priority='高'; status='已实现'; createDate='2026/05/12'; lastChangeDate='2026/05/12'; changeStatus='新增'; modifyCount=1; softwareId='SW-0002'; isInitial=$false },
  @{ id='RW-0075'; name='值守面板定制'; source='系统方案'; requirementType='功能需求'; priority='低'; status='已设计'; createDate='2026/05/12'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0002'; isInitial=$true }
)

$sw3Tasks = @(
  @{ id='RW-0030'; name='多源任务接入'; source='系统方案'; requirementType='功能需求'; priority='高'; status='已接受'; createDate='2026/05/08'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0003'; isInitial=$true },
  @{ id='RW-0031'; name='任务模板管理'; source='内部分解'; requirementType='功能需求'; priority='中'; status='已设计'; createDate='2026/05/08'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0003'; isInitial=$true },
  @{ id='RW-0032'; name='分析节点调度'; source='上级系统'; requirementType='功能需求'; priority='高'; status='已实现'; createDate='2026/05/08'; lastChangeDate='2026/05/11'; changeStatus='修改'; modifyCount=2; softwareId='SW-0003'; isInitial=$false },
  @{ id='RW-0033'; name='任务执行监控'; source='系统方案'; requirementType='功能需求'; priority='高'; status='已设计'; createDate='2026/05/08'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0003'; isInitial=$true },
  @{ id='RW-0034'; name='日志清洗规则'; source='内部分解'; requirementType='功能需求'; priority='中'; status='已接受'; createDate='2026/05/09'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0003'; isInitial=$true },
  @{ id='RW-0035'; name='全文检索加速'; source='上级系统'; requirementType='功能需求'; priority='高'; status='已实现'; createDate='2026/05/09'; lastChangeDate='2026/05/12'; changeStatus='新增'; modifyCount=1; softwareId='SW-0003'; isInitial=$false },
  @{ id='RW-0036'; name='筛选条件保存'; source='系统方案'; requirementType='功能需求'; priority='中'; status='已设计'; createDate='2026/05/09'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0003'; isInitial=$true },
  @{ id='RW-0037'; name='图表主题切换'; source='内部分解'; requirementType='功能需求'; priority='低'; status='已接受'; createDate='2026/05/09'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0003'; isInitial=$true },
  @{ id='RW-0038'; name='指标阈值高亮'; source='系统方案'; requirementType='功能需求'; priority='中'; status='已设计'; createDate='2026/05/10'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0003'; isInitial=$true },
  @{ id='RW-0039'; name='报表批量导出'; source='上级系统'; requirementType='功能需求'; priority='中'; status='已实现'; createDate='2026/05/10'; lastChangeDate='2026/05/12'; changeStatus='修改'; modifyCount=1; softwareId='SW-0003'; isInitial=$false },
  @{ id='RW-0040'; name='报表定时投递'; source='内部分解'; requirementType='功能需求'; priority='中'; status='已接受'; createDate='2026/05/10'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0003'; isInitial=$true },
  @{ id='RW-0041'; name='分析结果比对'; source='系统方案'; requirementType='功能需求'; priority='高'; status='已设计'; createDate='2026/05/10'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0003'; isInitial=$true },
  @{ id='RW-0042'; name='历史任务回放'; source='上级系统'; requirementType='功能需求'; priority='高'; status='已实现'; createDate='2026/05/11'; lastChangeDate='2026/05/12'; changeStatus='修改'; modifyCount=2; softwareId='SW-0003'; isInitial=$false },
  @{ id='RW-0043'; name='外部接口适配'; source='系统方案'; requirementType='功能需求'; priority='中'; status='已接受'; createDate='2026/05/11'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0003'; isInitial=$true },
  @{ id='RW-0044'; name='租户隔离控制'; source='上级系统'; requirementType='非功能性需求'; priority='高'; status='已设计'; createDate='2026/05/11'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0003'; isInitial=$true },
  @{ id='RW-0045'; name='操作审计报表'; source='内部分解'; requirementType='非功能性需求'; priority='中'; status='已接受'; createDate='2026/05/12'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0003'; isInitial=$true },
  @{ id='RW-0046'; name='资源用量看板'; source='系统方案'; requirementType='功能需求'; priority='低'; status='已设计'; createDate='2026/05/12'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0003'; isInitial=$true },
  @{ id='RW-0047'; name='分析结果订阅推送'; source='内部分解'; requirementType='功能需求'; priority='中'; status='已接受'; createDate='2026/05/12'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0003'; isInitial=$true },
  @{ id='RW-0076'; name='分析模板共享'; source='系统方案'; requirementType='功能需求'; priority='中'; status='已设计'; createDate='2026/05/12'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0003'; isInitial=$true },
  @{ id='RW-0077'; name='跨周期报表比对'; source='上级系统'; requirementType='功能需求'; priority='高'; status='已实现'; createDate='2026/05/12'; lastChangeDate='2026/05/12'; changeStatus='修改'; modifyCount=1; softwareId='SW-0003'; isInitial=$false },
  @{ id='RW-0078'; name='大屏演示模式'; source='内部分解'; requirementType='功能需求'; priority='低'; status='已接受'; createDate='2026/05/12'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0003'; isInitial=$true }
)

$sw4Tasks = @(
  @{ id='RW-0048'; name='指控台启动编排'; source='系统方案'; requirementType='功能需求'; priority='高'; status='已验证'; createDate='2026/05/01'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0004'; isInitial=$true },
  @{ id='RW-0049'; name='多星态势接入'; source='上级系统'; requirementType='功能需求'; priority='高'; status='已实现'; createDate='2026/05/01'; lastChangeDate='2026/05/09'; changeStatus='修改'; modifyCount=2; softwareId='SW-0004'; isInitial=$false },
  @{ id='RW-0050'; name='轨道态势展示'; source='系统方案'; requirementType='功能需求'; priority='高'; status='已设计'; createDate='2026/05/02'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0004'; isInitial=$true },
  @{ id='RW-0051'; name='任务计划编排'; source='系统方案'; requirementType='功能需求'; priority='高'; status='已接受'; createDate='2026/05/02'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0004'; isInitial=$true },
  @{ id='RW-0052'; name='指令安全校核'; source='上级系统'; requirementType='非功能性需求'; priority='高'; status='已实现'; createDate='2026/05/03'; lastChangeDate='2026/05/10'; changeStatus='新增'; modifyCount=1; softwareId='SW-0004'; isInitial=$false },
  @{ id='RW-0053'; name='远程指令下发'; source='系统方案'; requirementType='功能需求'; priority='高'; status='已设计'; createDate='2026/05/03'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0004'; isInitial=$true },
  @{ id='RW-0054'; name='回执结果跟踪'; source='内部分解'; requirementType='功能需求'; priority='中'; status='已接受'; createDate='2026/05/04'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0004'; isInitial=$true },
  @{ id='RW-0055'; name='异常链路告警'; source='上级系统'; requirementType='功能需求'; priority='中'; status='已实现'; createDate='2026/05/04'; lastChangeDate='2026/05/11'; changeStatus='修改'; modifyCount=1; softwareId='SW-0004'; isInitial=$false },
  @{ id='RW-0056'; name='值班席位权限'; source='系统方案'; requirementType='非功能性需求'; priority='高'; status='已设计'; createDate='2026/05/05'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0004'; isInitial=$true },
  @{ id='RW-0057'; name='任务窗口排程'; source='内部分解'; requirementType='功能需求'; priority='中'; status='已接受'; createDate='2026/05/05'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0004'; isInitial=$true },
  @{ id='RW-0058'; name='资源冲突检测'; source='上级系统'; requirementType='功能需求'; priority='高'; status='已实现'; createDate='2026/05/06'; lastChangeDate='2026/05/12'; changeStatus='修改'; modifyCount=2; softwareId='SW-0004'; isInitial=$false },
  @{ id='RW-0059'; name='协同会话管理'; source='系统方案'; requirementType='功能需求'; priority='中'; status='已设计'; createDate='2026/05/06'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0004'; isInitial=$true },
  @{ id='RW-0060'; name='操作日志留痕'; source='内部分解'; requirementType='非功能性需求'; priority='中'; status='已接受'; createDate='2026/05/07'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0004'; isInitial=$true },
  @{ id='RW-0061'; name='应急预案切换'; source='上级系统'; requirementType='功能需求'; priority='高'; status='已实现'; createDate='2026/05/07'; lastChangeDate='2026/05/12'; changeStatus='新增'; modifyCount=1; softwareId='SW-0004'; isInitial=$false },
  @{ id='RW-0062'; name='指控数据归档'; source='系统方案'; requirementType='功能需求'; priority='中'; status='已设计'; createDate='2026/05/08'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0004'; isInitial=$true },
  @{ id='RW-0063'; name='报文模板管理'; source='内部分解'; requirementType='功能需求'; priority='中'; status='已接受'; createDate='2026/05/08'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0004'; isInitial=$true },
  @{ id='RW-0064'; name='星地链路模拟'; source='系统方案'; requirementType='功能需求'; priority='中'; status='已设计'; createDate='2026/05/09'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0004'; isInitial=$true },
  @{ id='RW-0065'; name='训练模式回放'; source='上级系统'; requirementType='功能需求'; priority='高'; status='已实现'; createDate='2026/05/09'; lastChangeDate='2026/05/12'; changeStatus='修改'; modifyCount=2; softwareId='SW-0004'; isInitial=$false },
  @{ id='RW-0066'; name='看板指标汇总'; source='内部分解'; requirementType='功能需求'; priority='低'; status='已接受'; createDate='2026/05/10'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0004'; isInitial=$true },
  @{ id='RW-0067'; name='值班消息推送'; source='系统方案'; requirementType='功能需求'; priority='中'; status='已设计'; createDate='2026/05/10'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0004'; isInitial=$true },
  @{ id='RW-0068'; name='操作审计导出'; source='内部分解'; requirementType='非功能性需求'; priority='低'; status='已接受'; createDate='2026/05/11'; lastChangeDate=''; changeStatus='无'; modifyCount=0; softwareId='SW-0004'; isInitial=$true }
)

$requirementSpecs = @(
  @{ id='RQ-0020'; taskId='RW-0016'; moduleId='MOD-0024'; softwareId='SW-0002'; name='提供遥测链路健康状态诊断'; moduleName='链路健康诊断模块'; unitId='XU-0029'; unitName='链路探测单元'; codeId='CU-0015'; codeName='link_health_monitor.cpp'; unitTestId='TU-0014'; unitTestName='链路健康单元测试'; integrationTestId='TIU-0012'; integrationTestName='链路健康集成测试'; configTestId='CTU-0013'; configTestName='链路诊断配置测试'; systemTestId='STU-0011'; systemTestName='链路健康验证' },
  @{ id='RQ-0021'; taskId='RW-0017'; moduleId='MOD-0025'; softwareId='SW-0002'; name='支持遥测缓存队列堆积监控'; moduleName='缓存队列管理模块'; unitId='XU-0030'; unitName='队列积压分析单元'; codeId='CU-0016'; codeName='queue_backpressure.cpp'; unitTestId='TU-0015'; unitTestName='队列管理单元测试'; integrationTestId='TIU-0013'; integrationTestName='缓存队列集成测试'; configTestId='CTU-0014'; configTestName='缓存队列配置测试'; systemTestId='STU-0012'; systemTestName='缓存队列验证' },
  @{ id='RQ-0022'; taskId='RW-0018'; moduleId='MOD-0026'; softwareId='SW-0002'; name='异常断链后应自动恢复会话'; moduleName='自动重连模块'; unitId='XU-0031'; unitName='重连状态机单元'; codeId='CU-0017'; codeName='auto_reconnect.cpp'; unitTestId='TU-0016'; unitTestName='自动重连单元测试'; integrationTestId='TIU-0014'; integrationTestName='自动重连集成测试'; configTestId='CTU-0015'; configTestName='自动重连配置测试'; systemTestId='STU-0013'; systemTestName='自动重连验证' },
  @{ id='RQ-0023'; taskId='RW-0019'; moduleId='MOD-0027'; softwareId='SW-0002'; name='设备应支持北斗授时同步'; moduleName='时钟同步模块'; unitId='XU-0032'; unitName='授时同步单元'; codeId='CU-0018'; codeName='clock_sync.cpp'; unitTestId='TU-0017'; unitTestName='时钟同步单元测试'; integrationTestId='TIU-0015'; integrationTestName='时钟同步集成测试'; configTestId='CTU-0016'; configTestName='授时同步配置测试'; systemTestId='STU-0014'; systemTestName='时钟同步验证' },
  @{ id='RQ-0024'; taskId='RW-0020'; moduleId='MOD-0028'; softwareId='SW-0002'; name='遥测包应进行完整性校验'; moduleName='完整性校验模块'; unitId='XU-0033'; unitName='校验码处理单元'; codeId='CU-0019'; codeName='packet_crc.cpp'; unitTestId='TU-0018'; unitTestName='完整性校验单元测试'; integrationTestId='TIU-0016'; integrationTestName='完整性校验集成测试'; configTestId='CTU-0017'; configTestName='完整性校验配置测试'; systemTestId='STU-0015'; systemTestName='完整性校验验证' },
  @{ id='RQ-0025'; taskId='RW-0021'; moduleId='MOD-0029'; softwareId='SW-0002'; name='支持告警规则分级配置'; moduleName='告警规则模块'; unitId='XU-0034'; unitName='告警规则引擎单元'; codeId='CU-0020'; codeName='alarm_rule_engine.cpp'; unitTestId='TU-0019'; unitTestName='告警规则单元测试'; integrationTestId='TIU-0017'; integrationTestName='告警规则集成测试'; configTestId='CTU-0018'; configTestName='告警规则配置测试'; systemTestId='STU-0016'; systemTestName='告警规则验证' },
  @{ id='RQ-0026'; taskId='RW-0022'; moduleId='MOD-0030'; softwareId='SW-0002'; name='告警事件支持升级通知'; moduleName='告警通知模块'; unitId='XU-0035'; unitName='通知升级策略单元'; codeId='CU-0021'; codeName='alarm_escalation.cpp'; unitTestId='TU-0020'; unitTestName='告警通知单元测试'; integrationTestId='TIU-0018'; integrationTestName='告警通知集成测试'; configTestId='CTU-0019'; configTestName='升级通知配置测试'; systemTestId='STU-0017'; systemTestName='告警通知验证' },
  @{ id='RQ-0027'; taskId='RW-0023'; moduleId='MOD-0031'; softwareId='SW-0002'; name='运行日志支持周期归档'; moduleName='日志归档模块'; unitId='XU-0036'; unitName='日志归档执行单元'; codeId='CU-0022'; codeName='log_archiver.cpp'; unitTestId='TU-0021'; unitTestName='日志归档单元测试'; integrationTestId='TIU-0019'; integrationTestName='日志归档集成测试'; configTestId='CTU-0020'; configTestName='日志归档配置测试'; systemTestId='STU-0018'; systemTestName='日志归档验证' },
  @{ id='RQ-0028'; taskId='RW-0024'; moduleId='MOD-0032'; softwareId='SW-0002'; name='远程参数支持安全下发'; moduleName='远程下发模块'; unitId='XU-0037'; unitName='参数下发校验单元'; codeId='CU-0023'; codeName='remote_push.cpp'; unitTestId='TU-0022'; unitTestName='远程下发单元测试'; integrationTestId='TIU-0020'; integrationTestName='远程下发集成测试'; configTestId='CTU-0021'; configTestName='远程下发配置测试'; systemTestId='STU-0019'; systemTestName='远程下发验证' },
  @{ id='RQ-0029'; taskId='RW-0025'; moduleId='MOD-0033'; softwareId='SW-0002'; name='配置版本支持回滚恢复'; moduleName='版本回滚模块'; unitId='XU-0038'; unitName='版本回滚控制单元'; codeId='CU-0024'; codeName='config_rollback.cpp'; unitTestId='TU-0023'; unitTestName='回滚恢复单元测试'; integrationTestId='TIU-0021'; integrationTestName='回滚恢复集成测试'; configTestId='CTU-0022'; configTestName='回滚恢复配置测试'; systemTestId='STU-0020'; systemTestName='回滚恢复验证' },
  @{ id='RQ-0030'; taskId='RW-0026'; moduleId='MOD-0034'; softwareId='SW-0002'; name='操作行为应保留审计记录'; moduleName='操作审计模块'; unitId='XU-0039'; unitName='审计事件记录单元'; codeId='CU-0025'; codeName='audit_recorder.cpp'; unitTestId='TU-0024'; unitTestName='操作审计单元测试'; integrationTestId='TIU-0022'; integrationTestName='操作审计集成测试'; configTestId='CTU-0023'; configTestName='操作审计配置测试'; systemTestId='STU-0021'; systemTestName='操作审计验证' },
  @{ id='RQ-0031'; taskId='RW-0027'; moduleId='MOD-0035'; softwareId='SW-0002'; name='本地维护模式应支持隔离运行'; moduleName='维护模式模块'; unitId='XU-0040'; unitName='维护模式切换单元'; codeId='CU-0026'; codeName='maintenance_mode.cpp'; unitTestId='TU-0025'; unitTestName='维护模式单元测试'; integrationTestId='TIU-0023'; integrationTestName='维护模式集成测试'; configTestId='CTU-0024'; configTestName='维护模式配置测试'; systemTestId='STU-0022'; systemTestName='维护模式验证' },
  @{ id='RQ-0032'; taskId='RW-0028'; moduleId='MOD-0036'; softwareId='SW-0002'; name='串口调试接口支持会话控制'; moduleName='串口调试模块'; unitId='XU-0041'; unitName='串口会话控制单元'; codeId='CU-0027'; codeName='serial_console.cpp'; unitTestId='TU-0026'; unitTestName='串口调试单元测试'; integrationTestId='TIU-0024'; integrationTestName='串口调试集成测试'; configTestId='CTU-0025'; configTestName='串口调试配置测试'; systemTestId='STU-0023'; systemTestName='串口调试验证' },
  @{ id='RQ-0033'; taskId='RW-0029'; moduleId='MOD-0037'; softwareId='SW-0002'; name='离线数据支持断点补传'; moduleName='补传恢复模块'; unitId='XU-0042'; unitName='离线补传控制单元'; codeId='CU-0028'; codeName='offline_resend.cpp'; unitTestId='TU-0027'; unitTestName='离线补传单元测试'; integrationTestId='TIU-0025'; integrationTestName='离线补传集成测试'; configTestId='CTU-0026'; configTestName='离线补传配置测试'; systemTestId='STU-0024'; systemTestName='离线补传验证' },
  @{ id='RQ-0034'; taskId='RW-0030'; moduleId='MOD-0038'; softwareId='SW-0003'; name='支持多源任务类型统一接入'; moduleName='任务接入模块'; unitId='XU-0043'; unitName='任务接入适配单元'; codeId='CU-0029'; codeName='source_adapter.ts'; unitTestId='TU-0028'; unitTestName='任务接入单元测试'; integrationTestId='TIU-0026'; integrationTestName='任务接入集成测试'; configTestId='CTU-0027'; configTestName='任务接入配置测试'; systemTestId='STU-0025'; systemTestName='任务接入验证' },
  @{ id='RQ-0035'; taskId='RW-0031'; moduleId='MOD-0039'; softwareId='SW-0003'; name='任务模板支持版本管理'; moduleName='模板管理模块'; unitId='XU-0044'; unitName='模板版本存储单元'; codeId='CU-0030'; codeName='template_version.ts'; unitTestId='TU-0029'; unitTestName='模板管理单元测试'; integrationTestId='TIU-0027'; integrationTestName='模板管理集成测试'; configTestId='CTU-0028'; configTestName='模板管理配置测试'; systemTestId='STU-0026'; systemTestName='模板管理验证' },
  @{ id='RQ-0036'; taskId='RW-0032'; moduleId='MOD-0040'; softwareId='SW-0003'; name='分析节点支持弹性调度'; moduleName='节点调度模块'; unitId='XU-0045'; unitName='节点调度策略单元'; codeId='CU-0031'; codeName='node_scheduler.ts'; unitTestId='TU-0030'; unitTestName='节点调度单元测试'; integrationTestId='TIU-0028'; integrationTestName='节点调度集成测试'; configTestId='CTU-0029'; configTestName='节点调度配置测试'; systemTestId='STU-0027'; systemTestName='节点调度验证' },
  @{ id='RQ-0037'; taskId='RW-0033'; moduleId='MOD-0041'; softwareId='SW-0003'; name='任务执行过程应可视监控'; moduleName='执行监控模块'; unitId='XU-0046'; unitName='执行监控采集单元'; codeId='CU-0032'; codeName='execution_monitor.ts'; unitTestId='TU-0031'; unitTestName='执行监控单元测试'; integrationTestId='TIU-0029'; integrationTestName='执行监控集成测试'; configTestId='CTU-0030'; configTestName='执行监控配置测试'; systemTestId='STU-0028'; systemTestName='执行监控验证' },
  @{ id='RQ-0038'; taskId='RW-0034'; moduleId='MOD-0042'; softwareId='SW-0003'; name='日志清洗规则支持自定义'; moduleName='日志清洗模块'; unitId='XU-0047'; unitName='清洗规则解释单元'; codeId='CU-0033'; codeName='clean_rule_parser.ts'; unitTestId='TU-0032'; unitTestName='日志清洗单元测试'; integrationTestId='TIU-0030'; integrationTestName='日志清洗集成测试'; configTestId='CTU-0031'; configTestName='日志清洗配置测试'; systemTestId='STU-0029'; systemTestName='日志清洗验证' },
  @{ id='RQ-0039'; taskId='RW-0035'; moduleId='MOD-0043'; softwareId='SW-0003'; name='全文检索能力支持索引加速'; moduleName='检索加速模块'; unitId='XU-0048'; unitName='索引加速单元'; codeId='CU-0034'; codeName='search_accelerator.ts'; unitTestId='TU-0033'; unitTestName='检索加速单元测试'; integrationTestId='TIU-0031'; integrationTestName='检索加速集成测试'; configTestId='CTU-0032'; configTestName='检索加速配置测试'; systemTestId='STU-0030'; systemTestName='检索加速验证' },
  @{ id='RQ-0040'; taskId='RW-0036'; moduleId='MOD-0044'; softwareId='SW-0003'; name='筛选条件支持保存复用'; moduleName='筛选保存模块'; unitId='XU-0049'; unitName='筛选条件存储单元'; codeId='CU-0035'; codeName='filter_preset.ts'; unitTestId='TU-0034'; unitTestName='筛选保存单元测试'; integrationTestId='TIU-0032'; integrationTestName='筛选保存集成测试'; configTestId='CTU-0033'; configTestName='筛选保存配置测试'; systemTestId='STU-0031'; systemTestName='筛选保存验证' },
  @{ id='RQ-0041'; taskId='RW-0037'; moduleId='MOD-0045'; softwareId='SW-0003'; name='图表主题支持多套切换'; moduleName='主题切换模块'; unitId='XU-0050'; unitName='主题配置单元'; codeId='CU-0036'; codeName='theme_switcher.ts'; unitTestId='TU-0035'; unitTestName='主题切换单元测试'; integrationTestId='TIU-0033'; integrationTestName='主题切换集成测试'; configTestId='CTU-0034'; configTestName='主题切换配置测试'; systemTestId='STU-0032'; systemTestName='主题切换验证' },
  @{ id='RQ-0042'; taskId='RW-0038'; moduleId='MOD-0046'; softwareId='SW-0003'; name='指标阈值支持颜色高亮'; moduleName='阈值高亮模块'; unitId='XU-0051'; unitName='阈值着色单元'; codeId='CU-0037'; codeName='threshold_highlight.ts'; unitTestId='TU-0036'; unitTestName='阈值高亮单元测试'; integrationTestId='TIU-0034'; integrationTestName='阈值高亮集成测试'; configTestId='CTU-0035'; configTestName='阈值高亮配置测试'; systemTestId='STU-0033'; systemTestName='阈值高亮验证' },
  @{ id='RQ-0043'; taskId='RW-0039'; moduleId='MOD-0047'; softwareId='SW-0003'; name='报表支持批量导出'; moduleName='批量导出模块'; unitId='XU-0052'; unitName='批量导出编排单元'; codeId='CU-0038'; codeName='bulk_export.ts'; unitTestId='TU-0037'; unitTestName='批量导出单元测试'; integrationTestId='TIU-0035'; integrationTestName='批量导出集成测试'; configTestId='CTU-0036'; configTestName='批量导出配置测试'; systemTestId='STU-0034'; systemTestName='批量导出验证' },
  @{ id='RQ-0044'; taskId='RW-0040'; moduleId='MOD-0048'; softwareId='SW-0003'; name='报表支持定时投递'; moduleName='定时投递模块'; unitId='XU-0053'; unitName='定时投递计划单元'; codeId='CU-0039'; codeName='scheduled_delivery.ts'; unitTestId='TU-0038'; unitTestName='定时投递单元测试'; integrationTestId='TIU-0036'; integrationTestName='定时投递集成测试'; configTestId='CTU-0037'; configTestName='定时投递配置测试'; systemTestId='STU-0035'; systemTestName='定时投递验证' },
  @{ id='RQ-0045'; taskId='RW-0041'; moduleId='MOD-0049'; softwareId='SW-0003'; name='分析结果支持差异比对'; moduleName='结果比对模块'; unitId='XU-0054'; unitName='差异比对分析单元'; codeId='CU-0040'; codeName='diff_analyzer.ts'; unitTestId='TU-0039'; unitTestName='结果比对单元测试'; integrationTestId='TIU-0037'; integrationTestName='结果比对集成测试'; configTestId='CTU-0038'; configTestName='结果比对配置测试'; systemTestId='STU-0036'; systemTestName='结果比对验证' },
  @{ id='RQ-0046'; taskId='RW-0042'; moduleId='MOD-0050'; softwareId='SW-0003'; name='历史任务支持回放分析'; moduleName='任务回放模块'; unitId='XU-0055'; unitName='回放轨迹控制单元'; codeId='CU-0041'; codeName='history_replay.ts'; unitTestId='TU-0040'; unitTestName='历史回放单元测试'; integrationTestId='TIU-0038'; integrationTestName='历史回放集成测试'; configTestId='CTU-0039'; configTestName='历史回放配置测试'; systemTestId='STU-0037'; systemTestName='历史回放验证' },
  @{ id='RQ-0047'; taskId='RW-0043'; moduleId='MOD-0051'; softwareId='SW-0003'; name='对外接口支持协议适配'; moduleName='接口适配模块'; unitId='XU-0056'; unitName='协议映射适配单元'; codeId='CU-0042'; codeName='protocol_adapter.ts'; unitTestId='TU-0041'; unitTestName='接口适配单元测试'; integrationTestId='TIU-0039'; integrationTestName='接口适配集成测试'; configTestId='CTU-0040'; configTestName='接口适配配置测试'; systemTestId='STU-0038'; systemTestName='接口适配验证' },
  @{ id='RQ-0048'; taskId='RW-0044'; moduleId='MOD-0052'; softwareId='SW-0003'; name='平台需支持租户级数据隔离'; moduleName='租户隔离模块'; unitId='XU-0057'; unitName='租户隔离校验单元'; codeId='CU-0043'; codeName='tenant_guard.ts'; unitTestId='TU-0042'; unitTestName='租户隔离单元测试'; integrationTestId='TIU-0040'; integrationTestName='租户隔离集成测试'; configTestId='CTU-0041'; configTestName='租户隔离配置测试'; systemTestId='STU-0039'; systemTestName='租户隔离验证' },
  @{ id='RQ-0049'; taskId='RW-0045'; moduleId='MOD-0053'; softwareId='SW-0003'; name='支持生成操作审计报表'; moduleName='审计报表模块'; unitId='XU-0058'; unitName='审计报表汇总单元'; codeId='CU-0044'; codeName='audit_report.ts'; unitTestId='TU-0043'; unitTestName='审计报表单元测试'; integrationTestId='TIU-0041'; integrationTestName='审计报表集成测试'; configTestId='CTU-0042'; configTestName='审计报表配置测试'; systemTestId='STU-0040'; systemTestName='审计报表验证' },
  @{ id='RQ-0050'; taskId='RW-0046'; moduleId='MOD-0054'; softwareId='SW-0003'; name='资源用量应形成可视化看板'; moduleName='资源看板模块'; unitId='XU-0059'; unitName='资源指标聚合单元'; codeId='CU-0045'; codeName='resource_dashboard.ts'; unitTestId='TU-0044'; unitTestName='资源看板单元测试'; integrationTestId='TIU-0042'; integrationTestName='资源看板集成测试'; configTestId='CTU-0043'; configTestName='资源看板配置测试'; systemTestId='STU-0041'; systemTestName='资源看板验证' },
  @{ id='RQ-0051'; taskId='RW-0047'; moduleId='MOD-0055'; softwareId='SW-0003'; name='分析结果支持订阅推送'; moduleName='订阅推送模块'; unitId='XU-0060'; unitName='推送分发单元'; codeId='CU-0046'; codeName='result_push.ts'; unitTestId='TU-0045'; unitTestName='订阅推送单元测试'; integrationTestId='TIU-0043'; integrationTestName='订阅推送集成测试'; configTestId='CTU-0044'; configTestName='订阅推送配置测试'; systemTestId='STU-0042'; systemTestName='订阅推送验证' },
  @{ id='RQ-0073'; taskId='RW-0069'; moduleId='MOD-0077'; softwareId='SW-0002'; name='支持多通道遥测统一汇聚'; moduleName='遥测汇聚模块'; unitId='XU-0082'; unitName='汇聚处理单元'; codeId='CU-0068'; codeName='telemetry_merge.cpp'; unitTestId='TU-0067'; unitTestName='遥测汇聚单元测试'; integrationTestId='TIU-0065'; integrationTestName='遥测汇聚集成测试'; configTestId='CTU-0066'; configTestName='遥测汇聚配置测试'; systemTestId='STU-0064'; systemTestName='遥测汇聚验证' },
  @{ id='RQ-0074'; taskId='RW-0070'; moduleId='MOD-0078'; softwareId='SW-0002'; name='缓存数据支持自动清理策略'; moduleName='缓存清理模块'; unitId='XU-0083'; unitName='缓存清理单元'; codeId='CU-0069'; codeName='cache_cleanup.cpp'; unitTestId='TU-0068'; unitTestName='缓存清理单元测试'; integrationTestId='TIU-0066'; integrationTestName='缓存清理集成测试'; configTestId='CTU-0067'; configTestName='缓存清理配置测试'; systemTestId='STU-0065'; systemTestName='缓存清理验证' },
  @{ id='RQ-0075'; taskId='RW-0071'; moduleId='MOD-0079'; softwareId='SW-0002'; name='支持遥测分片帧自动重组'; moduleName='帧重组模块'; unitId='XU-0084'; unitName='帧重组单元'; codeId='CU-0070'; codeName='frame_reassemble.cpp'; unitTestId='TU-0069'; unitTestName='帧重组单元测试'; integrationTestId='TIU-0067'; integrationTestName='帧重组集成测试'; configTestId='CTU-0068'; configTestName='帧重组配置测试'; systemTestId='STU-0066'; systemTestName='帧重组验证' },
  @{ id='RQ-0076'; taskId='RW-0072'; moduleId='MOD-0080'; softwareId='SW-0002'; name='链路切换应支持策略配置'; moduleName='切换策略模块'; unitId='XU-0085'; unitName='切换策略单元'; codeId='CU-0071'; codeName='link_switch.cpp'; unitTestId='TU-0070'; unitTestName='链路切换单元测试'; integrationTestId='TIU-0068'; integrationTestName='链路切换集成测试'; configTestId='CTU-0069'; configTestName='链路切换配置测试'; systemTestId='STU-0067'; systemTestName='链路切换验证' },
  @{ id='RQ-0077'; taskId='RW-0073'; moduleId='MOD-0081'; softwareId='SW-0002'; name='系统状态支持快照导出'; moduleName='快照导出模块'; unitId='XU-0086'; unitName='快照导出单元'; codeId='CU-0072'; codeName='snapshot_export.cpp'; unitTestId='TU-0071'; unitTestName='快照导出单元测试'; integrationTestId='TIU-0069'; integrationTestName='快照导出集成测试'; configTestId='CTU-0070'; configTestName='快照导出配置测试'; systemTestId='STU-0068'; systemTestName='快照导出验证' },
  @{ id='RQ-0078'; taskId='RW-0074'; moduleId='MOD-0082'; softwareId='SW-0002'; name='温控异常应支持联动处置'; moduleName='温控联动模块'; unitId='XU-0087'; unitName='联动控制单元'; codeId='CU-0073'; codeName='thermal_action.cpp'; unitTestId='TU-0072'; unitTestName='温控联动单元测试'; integrationTestId='TIU-0070'; integrationTestName='温控联动集成测试'; configTestId='CTU-0071'; configTestName='温控联动配置测试'; systemTestId='STU-0069'; systemTestName='温控联动验证' },
  @{ id='RQ-0079'; taskId='RW-0075'; moduleId='MOD-0083'; softwareId='SW-0002'; name='值守面板支持字段定制'; moduleName='面板定制模块'; unitId='XU-0088'; unitName='面板配置单元'; codeId='CU-0074'; codeName='panel_customize.cpp'; unitTestId='TU-0073'; unitTestName='面板定制单元测试'; integrationTestId='TIU-0071'; integrationTestName='面板定制集成测试'; configTestId='CTU-0072'; configTestName='面板定制配置测试'; systemTestId='STU-0070'; systemTestName='面板定制验证' },
  @{ id='RQ-0080'; taskId='RW-0076'; moduleId='MOD-0084'; softwareId='SW-0003'; name='分析模板支持共享复用'; moduleName='模板共享模块'; unitId='XU-0089'; unitName='模板共享单元'; codeId='CU-0075'; codeName='template_share.ts'; unitTestId='TU-0074'; unitTestName='模板共享单元测试'; integrationTestId='TIU-0072'; integrationTestName='模板共享集成测试'; configTestId='CTU-0073'; configTestName='模板共享配置测试'; systemTestId='STU-0071'; systemTestName='模板共享验证' },
  @{ id='RQ-0081'; taskId='RW-0077'; moduleId='MOD-0085'; softwareId='SW-0003'; name='支持跨周期报表结果比对'; moduleName='周期比对模块'; unitId='XU-0090'; unitName='周期比对单元'; codeId='CU-0076'; codeName='period_compare.ts'; unitTestId='TU-0075'; unitTestName='周期比对单元测试'; integrationTestId='TIU-0073'; integrationTestName='周期比对集成测试'; configTestId='CTU-0074'; configTestName='周期比对配置测试'; systemTestId='STU-0072'; systemTestName='周期比对验证' },
  @{ id='RQ-0082'; taskId='RW-0078'; moduleId='MOD-0086'; softwareId='SW-0003'; name='支持大屏展示演示模式'; moduleName='演示模式模块'; unitId='XU-0091'; unitName='演示模式单元'; codeId='CU-0077'; codeName='demo_mode.ts'; unitTestId='TU-0076'; unitTestName='演示模式单元测试'; integrationTestId='TIU-0074'; integrationTestName='演示模式集成测试'; configTestId='CTU-0075'; configTestName='演示模式配置测试'; systemTestId='STU-0073'; systemTestName='演示模式验证' },
  @{ id='RQ-0052'; taskId='RW-0048'; moduleId='MOD-0056'; softwareId='SW-0004'; name='指控台上电后应完成启动编排'; moduleName='启动编排模块'; unitId='XU-0061'; unitName='启动编排控制单元'; codeId='CU-0047'; codeName='startup_orchestrator.ts'; unitTestId='TU-0046'; unitTestName='启动编排单元测试'; integrationTestId='TIU-0044'; integrationTestName='启动编排集成测试'; configTestId='CTU-0045'; configTestName='启动编排配置测试'; systemTestId='STU-0043'; systemTestName='启动编排验证' },
  @{ id='RQ-0053'; taskId='RW-0049'; moduleId='MOD-0057'; softwareId='SW-0004'; name='支持多星目标态势接入'; moduleName='态势接入模块'; unitId='XU-0062'; unitName='态势数据接入单元'; codeId='CU-0048'; codeName='situation_ingest.ts'; unitTestId='TU-0047'; unitTestName='态势接入单元测试'; integrationTestId='TIU-0045'; integrationTestName='态势接入集成测试'; configTestId='CTU-0046'; configTestName='态势接入配置测试'; systemTestId='STU-0044'; systemTestName='态势接入验证' },
  @{ id='RQ-0054'; taskId='RW-0050'; moduleId='MOD-0058'; softwareId='SW-0004'; name='支持轨道态势三维展示'; moduleName='态势展示模块'; unitId='XU-0063'; unitName='轨道渲染单元'; codeId='CU-0049'; codeName='orbit_renderer.ts'; unitTestId='TU-0048'; unitTestName='态势展示单元测试'; integrationTestId='TIU-0046'; integrationTestName='态势展示集成测试'; configTestId='CTU-0047'; configTestName='态势展示配置测试'; systemTestId='STU-0045'; systemTestName='态势展示验证' },
  @{ id='RQ-0055'; taskId='RW-0051'; moduleId='MOD-0059'; softwareId='SW-0004'; name='支持指控任务计划编排'; moduleName='计划编排模块'; unitId='XU-0064'; unitName='计划流程单元'; codeId='CU-0050'; codeName='plan_workflow.ts'; unitTestId='TU-0049'; unitTestName='计划编排单元测试'; integrationTestId='TIU-0047'; integrationTestName='计划编排集成测试'; configTestId='CTU-0048'; configTestName='计划编排配置测试'; systemTestId='STU-0046'; systemTestName='计划编排验证' },
  @{ id='RQ-0056'; taskId='RW-0052'; moduleId='MOD-0060'; softwareId='SW-0004'; name='指令下发前应完成安全校核'; moduleName='安全校核模块'; unitId='XU-0065'; unitName='指令校核单元'; codeId='CU-0051'; codeName='command_guard.ts'; unitTestId='TU-0050'; unitTestName='安全校核单元测试'; integrationTestId='TIU-0048'; integrationTestName='安全校核集成测试'; configTestId='CTU-0049'; configTestName='安全校核配置测试'; systemTestId='STU-0047'; systemTestName='安全校核验证' },
  @{ id='RQ-0057'; taskId='RW-0053'; moduleId='MOD-0061'; softwareId='SW-0004'; name='支持远程指令可靠下发'; moduleName='指令下发模块'; unitId='XU-0066'; unitName='下发控制单元'; codeId='CU-0052'; codeName='remote_command.ts'; unitTestId='TU-0051'; unitTestName='指令下发单元测试'; integrationTestId='TIU-0049'; integrationTestName='指令下发集成测试'; configTestId='CTU-0050'; configTestName='指令下发配置测试'; systemTestId='STU-0048'; systemTestName='指令下发验证' },
  @{ id='RQ-0058'; taskId='RW-0054'; moduleId='MOD-0062'; softwareId='SW-0004'; name='支持指令回执过程跟踪'; moduleName='回执跟踪模块'; unitId='XU-0067'; unitName='回执跟踪单元'; codeId='CU-0053'; codeName='ack_tracker.ts'; unitTestId='TU-0052'; unitTestName='回执跟踪单元测试'; integrationTestId='TIU-0050'; integrationTestName='回执跟踪集成测试'; configTestId='CTU-0051'; configTestName='回执跟踪配置测试'; systemTestId='STU-0049'; systemTestName='回执跟踪验证' },
  @{ id='RQ-0059'; taskId='RW-0055'; moduleId='MOD-0063'; softwareId='SW-0004'; name='异常链路应触发实时告警'; moduleName='链路告警模块'; unitId='XU-0068'; unitName='链路告警单元'; codeId='CU-0054'; codeName='link_alarm.ts'; unitTestId='TU-0053'; unitTestName='链路告警单元测试'; integrationTestId='TIU-0051'; integrationTestName='链路告警集成测试'; configTestId='CTU-0052'; configTestName='链路告警配置测试'; systemTestId='STU-0050'; systemTestName='链路告警验证' },
  @{ id='RQ-0060'; taskId='RW-0056'; moduleId='MOD-0064'; softwareId='SW-0004'; name='值班席位应支持权限隔离'; moduleName='席位权限模块'; unitId='XU-0069'; unitName='席位鉴权单元'; codeId='CU-0055'; codeName='console_auth.ts'; unitTestId='TU-0054'; unitTestName='席位权限单元测试'; integrationTestId='TIU-0052'; integrationTestName='席位权限集成测试'; configTestId='CTU-0053'; configTestName='席位权限配置测试'; systemTestId='STU-0051'; systemTestName='席位权限验证' },
  @{ id='RQ-0061'; taskId='RW-0057'; moduleId='MOD-0065'; softwareId='SW-0004'; name='支持任务时间窗口排程'; moduleName='窗口排程模块'; unitId='XU-0070'; unitName='窗口排程单元'; codeId='CU-0056'; codeName='window_scheduler.ts'; unitTestId='TU-0055'; unitTestName='窗口排程单元测试'; integrationTestId='TIU-0053'; integrationTestName='窗口排程集成测试'; configTestId='CTU-0054'; configTestName='窗口排程配置测试'; systemTestId='STU-0052'; systemTestName='窗口排程验证' },
  @{ id='RQ-0062'; taskId='RW-0058'; moduleId='MOD-0066'; softwareId='SW-0004'; name='支持资源冲突自动检测'; moduleName='冲突检测模块'; unitId='XU-0071'; unitName='冲突分析单元'; codeId='CU-0057'; codeName='conflict_detector.ts'; unitTestId='TU-0056'; unitTestName='冲突检测单元测试'; integrationTestId='TIU-0054'; integrationTestName='冲突检测集成测试'; configTestId='CTU-0055'; configTestName='冲突检测配置测试'; systemTestId='STU-0053'; systemTestName='冲突检测验证' },
  @{ id='RQ-0063'; taskId='RW-0059'; moduleId='MOD-0067'; softwareId='SW-0004'; name='支持协同会话统一管理'; moduleName='协同会话模块'; unitId='XU-0072'; unitName='会话管理单元'; codeId='CU-0058'; codeName='session_hub.ts'; unitTestId='TU-0057'; unitTestName='会话管理单元测试'; integrationTestId='TIU-0055'; integrationTestName='协同会话集成测试'; configTestId='CTU-0056'; configTestName='协同会话配置测试'; systemTestId='STU-0054'; systemTestName='协同会话验证' },
  @{ id='RQ-0064'; taskId='RW-0060'; moduleId='MOD-0068'; softwareId='SW-0004'; name='操作行为应支持日志留痕'; moduleName='留痕审计模块'; unitId='XU-0073'; unitName='留痕记录单元'; codeId='CU-0059'; codeName='audit_trail.ts'; unitTestId='TU-0058'; unitTestName='日志留痕单元测试'; integrationTestId='TIU-0056'; integrationTestName='日志留痕集成测试'; configTestId='CTU-0057'; configTestName='日志留痕配置测试'; systemTestId='STU-0055'; systemTestName='日志留痕验证' },
  @{ id='RQ-0065'; taskId='RW-0061'; moduleId='MOD-0069'; softwareId='SW-0004'; name='支持应急预案快速切换'; moduleName='预案切换模块'; unitId='XU-0074'; unitName='预案切换单元'; codeId='CU-0060'; codeName='emergency_switch.ts'; unitTestId='TU-0059'; unitTestName='预案切换单元测试'; integrationTestId='TIU-0057'; integrationTestName='预案切换集成测试'; configTestId='CTU-0058'; configTestName='预案切换配置测试'; systemTestId='STU-0056'; systemTestName='预案切换验证' },
  @{ id='RQ-0066'; taskId='RW-0062'; moduleId='MOD-0070'; softwareId='SW-0004'; name='指控数据应支持周期归档'; moduleName='数据归档模块'; unitId='XU-0075'; unitName='归档执行单元'; codeId='CU-0061'; codeName='command_archive.ts'; unitTestId='TU-0060'; unitTestName='数据归档单元测试'; integrationTestId='TIU-0058'; integrationTestName='数据归档集成测试'; configTestId='CTU-0059'; configTestName='数据归档配置测试'; systemTestId='STU-0057'; systemTestName='数据归档验证' },
  @{ id='RQ-0067'; taskId='RW-0063'; moduleId='MOD-0071'; softwareId='SW-0004'; name='支持报文模板版本管理'; moduleName='报文模板模块'; unitId='XU-0076'; unitName='模板管理单元'; codeId='CU-0062'; codeName='message_template.ts'; unitTestId='TU-0061'; unitTestName='报文模板单元测试'; integrationTestId='TIU-0059'; integrationTestName='报文模板集成测试'; configTestId='CTU-0060'; configTestName='报文模板配置测试'; systemTestId='STU-0058'; systemTestName='报文模板验证' },
  @{ id='RQ-0068'; taskId='RW-0064'; moduleId='MOD-0072'; softwareId='SW-0004'; name='支持星地链路仿真'; moduleName='链路模拟模块'; unitId='XU-0077'; unitName='链路仿真单元'; codeId='CU-0063'; codeName='link_simulator.ts'; unitTestId='TU-0062'; unitTestName='链路模拟单元测试'; integrationTestId='TIU-0060'; integrationTestName='链路模拟集成测试'; configTestId='CTU-0061'; configTestName='链路模拟配置测试'; systemTestId='STU-0059'; systemTestName='链路模拟验证' },
  @{ id='RQ-0069'; taskId='RW-0065'; moduleId='MOD-0073'; softwareId='SW-0004'; name='支持训练模式任务回放'; moduleName='训练回放模块'; unitId='XU-0078'; unitName='回放执行单元'; codeId='CU-0064'; codeName='training_replay.ts'; unitTestId='TU-0063'; unitTestName='训练回放单元测试'; integrationTestId='TIU-0061'; integrationTestName='训练回放集成测试'; configTestId='CTU-0062'; configTestName='训练回放配置测试'; systemTestId='STU-0060'; systemTestName='训练回放验证' },
  @{ id='RQ-0070'; taskId='RW-0066'; moduleId='MOD-0074'; softwareId='SW-0004'; name='支持看板指标汇总展示'; moduleName='指标汇总模块'; unitId='XU-0079'; unitName='指标聚合单元'; codeId='CU-0065'; codeName='metric_summary.ts'; unitTestId='TU-0064'; unitTestName='指标汇总单元测试'; integrationTestId='TIU-0062'; integrationTestName='指标汇总集成测试'; configTestId='CTU-0063'; configTestName='指标汇总配置测试'; systemTestId='STU-0061'; systemTestName='指标汇总验证' },
  @{ id='RQ-0071'; taskId='RW-0067'; moduleId='MOD-0075'; softwareId='SW-0004'; name='支持值班消息多渠道推送'; moduleName='消息推送模块'; unitId='XU-0080'; unitName='消息推送单元'; codeId='CU-0066'; codeName='duty_push.ts'; unitTestId='TU-0065'; unitTestName='消息推送单元测试'; integrationTestId='TIU-0063'; integrationTestName='消息推送集成测试'; configTestId='CTU-0064'; configTestName='消息推送配置测试'; systemTestId='STU-0062'; systemTestName='消息推送验证' },
  @{ id='RQ-0072'; taskId='RW-0068'; moduleId='MOD-0076'; softwareId='SW-0004'; name='支持操作审计报表导出'; moduleName='审计导出模块'; unitId='XU-0081'; unitName='审计导出单元'; codeId='CU-0067'; codeName='audit_export.ts'; unitTestId='TU-0066'; unitTestName='审计导出单元测试'; integrationTestId='TIU-0064'; integrationTestName='审计导出集成测试'; configTestId='CTU-0065'; configTestName='审计导出配置测试'; systemTestId='STU-0063'; systemTestName='审计导出验证' }
)

$requirements = @()
$modules = @()
$units = @()
$codeUnits = @()
$unitTests = @()
$integrationTests = @()
$configTests = @()
$systemTests = @()

foreach ($spec in $requirementSpecs) {
  $requirements += @{ id=$spec.id; name=$spec.name; softwareId=$spec.softwareId; taskId=$spec.taskId; moduleId=$spec.moduleId }
  $modules += @{ id=$spec.moduleId; name=$spec.moduleName; softwareId=$spec.softwareId; requirementId=$spec.id }
  $units += @{ id=$spec.unitId; name=$spec.unitName; moduleId=$spec.moduleId; softwareId=$spec.softwareId; requirementId=$spec.id }
  $codeUnits += @{ id=$spec.codeId; internalId=('internal-' + $spec.codeId.ToLower()); name=$spec.codeName; designUnitId=$spec.unitId; softwareId=$spec.softwareId }
  $unitTests += @{ id=$spec.unitTestId; name=$spec.unitTestName; softwareId=$spec.softwareId; codeUnitId=$spec.codeId }
  $integrationTests += @{ id=$spec.integrationTestId; name=$spec.integrationTestName; softwareId=$spec.softwareId; moduleId=$spec.moduleId }
  $configTests += @{ id=$spec.configTestId; name=$spec.configTestName; softwareId=$spec.softwareId; requirementId=$spec.id }
  $systemTests += @{ id=$spec.systemTestId; name=$spec.systemTestName; softwareId=$spec.softwareId; taskId=$spec.taskId }
}

$json.softwareList = Add-UniqueById $json.softwareList $softwareList
$json.tasks = Add-UniqueById $json.tasks ($sw2Tasks + $sw3Tasks + $sw4Tasks)
$json.requirements = Add-UniqueById $json.requirements $requirements
$json.modules = Add-UniqueById $json.modules $modules
$json.units = Add-UniqueById $json.units $units
$json.codeUnits = Add-UniqueById $json.codeUnits $codeUnits
$json.unitTests = Add-UniqueById $json.unitTests $unitTests
$json.integrationTests = Add-UniqueById $json.integrationTests $integrationTests
$json.configTests = Add-UniqueById $json.configTests $configTests
$json.systemTests = Add-UniqueById $json.systemTests $systemTests

$json.traces.requirementTask = Add-TraceUnique $json.traces.requirementTask ($requirements | ForEach-Object { @{ sourceId=$_.id; targetId=$_.taskId } })
$json.traces.moduleRequirement = Add-TraceUnique $json.traces.moduleRequirement ($modules | ForEach-Object { @{ sourceId=$_.id; targetId=$_.requirementId } })
$json.traces.unitModule = Add-TraceUnique $json.traces.unitModule ($units | ForEach-Object { @{ sourceId=$_.id; targetId=$_.moduleId } })
$json.traces.unitRequirement = Add-TraceUnique $json.traces.unitRequirement ($units | ForEach-Object { @{ sourceId=$_.id; targetId=$_.requirementId } })
$json.traces.codeUnit = Add-TraceUnique $json.traces.codeUnit ($codeUnits | ForEach-Object { @{ sourceId=$_.id; targetId=$_.designUnitId } })
$json.traces.codeUnitTest = Add-TraceUnique $json.traces.codeUnitTest ($unitTests | ForEach-Object { @{ sourceId=$_.codeUnitId; targetId=$_.id } })
$json.traces.moduleIntegrationTest = Add-TraceUnique $json.traces.moduleIntegrationTest ($integrationTests | ForEach-Object { @{ sourceId=$_.moduleId; targetId=$_.id } })
$json.traces.requirementConfigTest = Add-TraceUnique $json.traces.requirementConfigTest ($configTests | ForEach-Object { @{ sourceId=$_.requirementId; targetId=$_.id } })
$json.traces.taskSystemTest = Add-TraceUnique $json.traces.taskSystemTest ($systemTests | ForEach-Object { @{ sourceId=$_.taskId; targetId=$_.id } })

$json.currentSoftwareId = 'SW-0002'
$jsonText = $json | ConvertTo-Json -Depth 100 -Compress
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText($dataPath, $jsonText, $utf8NoBom)

$summary = [ordered]@{
  'SW-0002 tasks' = @($json.tasks | Where-Object { $_.softwareId -eq 'SW-0002' }).Count
  'SW-0003 tasks' = @($json.tasks | Where-Object { $_.softwareId -eq 'SW-0003' }).Count
  'SW-0004 tasks' = @($json.tasks | Where-Object { $_.softwareId -eq 'SW-0004' }).Count
  'SW-0002 requirements' = @($json.requirements | Where-Object { $_.softwareId -eq 'SW-0002' }).Count
  'SW-0003 requirements' = @($json.requirements | Where-Object { $_.softwareId -eq 'SW-0003' }).Count
  'SW-0004 requirements' = @($json.requirements | Where-Object { $_.softwareId -eq 'SW-0004' }).Count
  'SW-0002 modules' = @($json.modules | Where-Object { $_.softwareId -eq 'SW-0002' }).Count
  'SW-0003 modules' = @($json.modules | Where-Object { $_.softwareId -eq 'SW-0003' }).Count
  'SW-0004 modules' = @($json.modules | Where-Object { $_.softwareId -eq 'SW-0004' }).Count
  'SW-0002 units' = @($json.units | Where-Object { $_.softwareId -eq 'SW-0002' }).Count
  'SW-0003 units' = @($json.units | Where-Object { $_.softwareId -eq 'SW-0003' }).Count
  'SW-0004 units' = @($json.units | Where-Object { $_.softwareId -eq 'SW-0004' }).Count
}
$summary.GetEnumerator() | ForEach-Object { '{0}: {1}' -f $_.Key, $_.Value }
